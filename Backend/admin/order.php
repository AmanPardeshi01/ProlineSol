<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('orders');

$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);
$order = db_one('SELECT * FROM orders WHERE id = ?', [$id]);
if ($order === null) {
    http_response_code(404);
    exit('Order not found.');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $action = (string) ($_POST['action'] ?? '');

    if ($action === 'status') {
        $to = (string) ($_POST['status'] ?? '');
        if (!isset(ORDER_STATUSES[$to])) {
            flash('error', 'Choose a valid status.');
        } else {
            db_exec('UPDATE orders SET status = ? WHERE id = ?', [$to, $id]);
            audit('order_status', 'order', $id, ['from' => $order['status'], 'to' => $to]);
            flash('success', 'Status updated to ' . ORDER_STATUSES[$to] . '.');
        }
    }

    if ($action === 'prices') {
        $saved = 0;
        $invalid = false;
        foreach ((array) ($_POST['price'] ?? []) as $itemId => $raw) {
            $raw = trim((string) $raw);
            if ($raw !== '' && (!is_numeric($raw) || (float) $raw < 0 || (float) $raw > 99999999)) {
                $invalid = true;
                continue;
            }
            db_exec(
                'UPDATE order_items SET quoted_price = ? WHERE id = ? AND order_id = ?',
                [$raw === '' ? null : number_format((float) $raw, 2, '.', ''), (int) $itemId, $id]
            );
            $saved++;
        }
        if ($saved > 0 && $order['status'] === 'new') {
            db_exec("UPDATE orders SET status = 'quoted' WHERE id = ?", [$id]);
            $order['status'] = 'quoted';
        }
        audit('quote_updated', 'order', $id, ['lines' => $saved]);
        flash($invalid ? 'error' : 'success', $invalid
            ? 'Some prices were not valid numbers and were skipped.'
            : 'Quoted prices saved.');
    }

    if ($action === 'note') {
        $body = text_in($_POST, 'body', 2000);
        if ($body === '') {
            flash('error', 'Write a note before saving.');
        } else {
            db_exec('INSERT INTO notes (entity, entity_id, user_id, body) VALUES (?, ?, ?, ?)', ['order', $id, (int) $user['id'], $body]);
            audit('note_added', 'order', $id);
            flash('success', 'Note added.');
        }
    }

    if ($action === 'anonymise' && ($_POST['confirm'] ?? '') === 'yes') {
        db_exec(
            "UPDATE orders SET name = 'Removed', company = 'Removed', phone = '', email = '', address = '',
                    city = '', gstin = NULL, notes = NULL, anonymised = 1 WHERE id = ?",
            [$id]
        );
        db_exec("DELETE FROM notes WHERE entity = 'order' AND entity_id = ?", [$id]);
        audit('anonymised', 'order', $id);
        flash('success', 'Personal details removed. The order record and product lines are kept.');
        redirect('order.php?id=' . $id);
    }

    redirect('order.php?id=' . $id);
}

$items = db_all('SELECT * FROM order_items WHERE order_id = ? ORDER BY id', [$id]);
$notes = db_all(
    'SELECT n.body, n.created_at, u.name AS author FROM notes n
       LEFT JOIN users u ON u.id = n.user_id
      WHERE n.entity = ? AND n.entity_id = ? ORDER BY n.created_at DESC, n.id DESC',
    ['order', $id]
);
$total = 0.0;
$priced = false;
foreach ($items as $i) {
    if ($i['quoted_price'] !== null) {
        $total += (float) $i['quoted_price'] * (int) $i['qty'];
        $priced = true;
    }
}

admin_head('Order ' . $order['reference'], $user, 'orders');
?>
<p><a href="orders.php">&larr; All orders</a></p>
<h1><?= e($order['reference']) ?> <?= status_badge($order['status'], ORDER_STATUSES) ?></h1>
<p class="muted">Received <?= e($order['created_at']) ?> · Consent recorded <?= e($order['consent_at']) ?></p>

<div class="grid2">
  <section class="card">
    <h2>Customer</h2>
    <dl class="kv">
      <dt>Company</dt><dd><?= e($order['company']) ?></dd>
      <dt>Contact</dt><dd><?= e($order['name']) ?></dd>
      <dt>Phone</dt><dd><?= e($order['phone']) ?>
        <?php if ($order['phone'] !== ''): ?>
          · <a href="<?= e(whatsapp_url($order['phone'])) ?>" target="_blank" rel="noopener">WhatsApp</a>
        <?php endif; ?></dd>
      <dt>Email</dt><dd><?= $order['email'] !== '' ? '<a href="mailto:' . e($order['email']) . '">' . e($order['email']) . '</a>' : '—' ?></dd>
      <dt>GSTIN</dt><dd><?= e($order['gstin'] ?: '—') ?></dd>
      <dt>Delivery address</dt><dd><?= e($order['address'] ?: '—') ?><br><?= e(trim($order['city'] . ' ' . $order['pincode'])) ?></dd>
      <dt>Required by</dt><dd><?= e($order['required_by'] ?: '—') ?></dd>
      <dt>Customer notes</dt><dd><?= nl2br(e($order['notes'] ?: '—')) ?></dd>
    </dl>
  </section>

  <section class="card">
    <h2>Status</h2>
    <form method="post" class="actions">
      <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
      <input type="hidden" name="id" value="<?= (int) $id ?>">
      <input type="hidden" name="action" value="status">
      <select name="status" style="width:auto">
        <?php foreach (ORDER_STATUSES as $key => $label): ?>
          <option value="<?= e($key) ?>" <?= $order['status'] === $key ? 'selected' : '' ?>><?= e($label) ?></option>
        <?php endforeach; ?>
      </select>
      <button class="btn" type="submit">Update status</button>
    </form>

    <h2>Remove personal data</h2>
    <p class="muted">Clears the customer's name, contact details and address, and deletes internal notes for this order. The order and product lines remain for records.</p>
    <form method="post" onsubmit="return confirm('Remove the personal details on this order? This cannot be undone.');">
      <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
      <input type="hidden" name="id" value="<?= (int) $id ?>">
      <input type="hidden" name="action" value="anonymise">
      <input type="hidden" name="confirm" value="yes">
      <button class="btn danger" type="submit" <?= (int) $order['anonymised'] ? 'disabled' : '' ?>>Remove personal data</button>
    </form>
  </section>
</div>

<h2>Products requested</h2>
<form method="post" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="id" value="<?= (int) $id ?>">
  <input type="hidden" name="action" value="prices">
  <table>
    <tr><th>Product</th><th>Category</th><th>Qty</th><th>Customer note</th><th>Quoted price per unit (₹)</th></tr>
    <?php foreach ($items as $i): ?>
      <tr>
        <td><?= e($i['product_name']) ?></td>
        <td><?= e($i['group_title']) ?></td>
        <td><?= (int) $i['qty'] ?></td>
        <td class="item-note"><?= e($i['note'] ?: '—') ?></td>
        <td style="min-width:160px">
          <input name="price[<?= (int) $i['id'] ?>]" inputmode="decimal" value="<?= e($i['quoted_price'] !== null ? number_format((float) $i['quoted_price'], 2, '.', '') : '') ?>" placeholder="Not quoted">
        </td>
      </tr>
    <?php endforeach; ?>
  </table>
  <div class="actions" style="margin-top:1rem">
    <button class="btn green" type="submit">Save quoted prices</button>
    <?php if ($priced): ?><span class="muted">Quoted total so far: ₹<?= e(money((string) $total)) ?> (excluding taxes and freight)</span><?php endif; ?>
  </div>
</form>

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
