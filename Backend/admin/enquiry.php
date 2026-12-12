<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('enquiries');

$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);
$enq = db_one('SELECT * FROM enquiries WHERE id = ?', [$id]);
if ($enq === null) {
    http_response_code(404);
    exit('Enquiry not found.');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $action = (string) ($_POST['action'] ?? '');

    if ($action === 'status') {
        $to = (string) ($_POST['status'] ?? '');
        if (!isset(ENQUIRY_STATUSES[$to])) {
            flash('error', 'Choose a valid status.');
        } else {
            db_exec('UPDATE enquiries SET status = ? WHERE id = ?', [$to, $id]);
            audit('enquiry_status', 'enquiry', $id, ['from' => $enq['status'], 'to' => $to]);
            flash('success', 'Status updated to ' . ENQUIRY_STATUSES[$to] . '.');
        }
    }

    if ($action === 'note') {
        $body = text_in($_POST, 'body', 2000);
        if ($body === '') {
            flash('error', 'Write a note before saving.');
        } else {
            db_exec('INSERT INTO notes (entity, entity_id, user_id, body) VALUES (?, ?, ?, ?)', ['enquiry', $id, (int) $user['id'], $body]);
            audit('note_added', 'enquiry', $id);
            flash('success', 'Note added.');
        }
    }

    if ($action === 'anonymise' && ($_POST['confirm'] ?? '') === 'yes') {
        db_exec(
            "UPDATE enquiries SET name = 'Removed', company = 'Removed', phone = '', email = '',
                    machine = NULL, message = '[removed]', anonymised = 1 WHERE id = ?",
            [$id]
        );
        db_exec("DELETE FROM notes WHERE entity = 'enquiry' AND entity_id = ?", [$id]);
        audit('anonymised', 'enquiry', $id);
        flash('success', 'Personal details removed from this enquiry.');
        redirect('enquiry.php?id=' . $id);
    }

    redirect('enquiry.php?id=' . $id);
}

$notes = db_all(
    'SELECT n.body, n.created_at, u.name AS author FROM notes n
       LEFT JOIN users u ON u.id = n.user_id
      WHERE n.entity = ? AND n.entity_id = ? ORDER BY n.created_at DESC, n.id DESC',
    ['enquiry', $id]
);

admin_head('Enquiry #' . $id, $user, 'enquiries');
?>
<p><a href="enquiries.php">&larr; All enquiries</a></p>
<h1>Enquiry from <?= e($enq['company']) ?> <?= status_badge($enq['status'], ENQUIRY_STATUSES) ?></h1>
<p class="muted"><?= $enq['type'] === 'amc' ? 'AMC enquiry' : 'General enquiry' ?> · Received <?= e($enq['created_at']) ?> · Consent recorded <?= e($enq['consent_at']) ?></p>

<div class="grid2">
  <section class="card">
    <h2>Contact</h2>
    <dl class="kv">
      <dt>Company</dt><dd><?= e($enq['company']) ?></dd>
      <dt>Name</dt><dd><?= e($enq['name']) ?></dd>
      <dt>Phone</dt><dd><?= e($enq['phone']) ?><?php if ($enq['phone'] !== ''): ?> · <a href="<?= e(whatsapp_url($enq['phone'])) ?>" target="_blank" rel="noopener">WhatsApp</a><?php endif; ?></dd>
      <dt>Email</dt><dd><?= $enq['email'] !== '' ? '<a href="mailto:' . e($enq['email']) . '">' . e($enq['email']) . '</a>' : '—' ?></dd>
      <dt>Machine / equipment</dt><dd><?= e($enq['machine'] ?: '—') ?></dd>
      <dt>Message</dt><dd><?= nl2br(e($enq['message'])) ?></dd>
    </dl>
  </section>
  <section class="card">
    <h2>Status</h2>
    <form method="post" class="actions">
      <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
      <input type="hidden" name="id" value="<?= (int) $id ?>">
      <input type="hidden" name="action" value="status">
      <select name="status" style="width:auto">
        <?php foreach (ENQUIRY_STATUSES as $key => $label): ?>
          <option value="<?= e($key) ?>" <?= $enq['status'] === $key ? 'selected' : '' ?>><?= e($label) ?></option>
        <?php endforeach; ?>
      </select>
      <button class="btn" type="submit">Update status</button>
    </form>

    <h2>Remove personal data</h2>
    <p class="muted">Clears the contact details and the message. The enquiry record and its status remain for reporting.</p>
    <form method="post" onsubmit="return confirm('Remove the personal details from this enquiry? This cannot be undone.');">
      <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
      <input type="hidden" name="id" value="<?= (int) $id ?>">
      <input type="hidden" name="action" value="anonymise">
      <input type="hidden" name="confirm" value="yes">
      <button class="btn danger" type="submit" <?= (int) $enq['anonymised'] ? 'disabled' : '' ?>>Remove personal data</button>
    </form>
  </section>
</div>

<h2>Internal notes</h2>
<form method="post" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="id" value="<?= (int) $id ?>">
  <input type="hidden" name="action" value="note">
  <label>Add a note (visible to staff only)
    <textarea name="body" maxlength="2000" required></textarea>
  </label>
  <button class="btn" type="submit">Save note</button>
</form>
<ul class="notes">
  <?php foreach ($notes as $n): ?>
    <li><?= nl2br(e($n['body'])) ?><br><span class="muted"><?= e($n['author'] ?: 'Removed user') ?> · <?= e($n['created_at']) ?></span></li>
  <?php endforeach; ?>
</ul>
<?php admin_foot();
