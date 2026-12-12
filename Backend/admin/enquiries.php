<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('enquiries');

[$where, $params] = enquiry_filter($_GET);
[$page, $offset] = page_window();
$total = (int) db_val("SELECT COUNT(*) FROM enquiries $where", $params);
$rows = db_all(
    "SELECT id, type, status, company, name, machine, created_at, anonymised
       FROM enquiries $where
      ORDER BY created_at DESC, id DESC
      LIMIT " . PER_PAGE . " OFFSET $offset",
    $params
);

$filters = [
    'status' => $_GET['status'] ?? '',
    'type' => $_GET['type'] ?? '',
    'q' => text_in($_GET, 'q', 100),
];
admin_head('Enquiries', $user, 'enquiries');
?>
<h1>Enquiries</h1>
<form method="get" class="toolbar">
  <label>Status
    <select name="status">
      <option value="">All</option>
      <?php foreach (ENQUIRY_STATUSES as $key => $label): ?>
        <option value="<?= e($key) ?>" <?= $filters['status'] === $key ? 'selected' : '' ?>><?= e($label) ?></option>
      <?php endforeach; ?>
    </select>
  </label>
  <label>Type
    <select name="type">
      <option value="">All</option>
      <option value="general" <?= $filters['type'] === 'general' ? 'selected' : '' ?>>General</option>
      <option value="amc" <?= $filters['type'] === 'amc' ? 'selected' : '' ?>>AMC</option>
    </select>
  </label>
  <label>Search
    <input type="search" name="q" value="<?= e($filters['q']) ?>">
  </label>
  <button class="btn" type="submit">Apply</button>
</form>

<table>
  <tr><th>Company</th><th>Contact</th><th>Type</th><th>Machine</th><th>Status</th><th>Received</th></tr>
  <?php if (!$rows): ?>
    <tr><td colspan="6" class="muted">No enquiries match these filters.</td></tr>
  <?php endif; ?>
  <?php foreach ($rows as $r): ?>
    <tr>
      <td><a href="enquiry.php?id=<?= (int) $r['id'] ?>"><?= e($r['company']) ?></a></td>
      <td><?= e($r['name']) ?></td>
      <td><?= e($r['type'] === 'amc' ? 'AMC' : 'General') ?></td>
      <td><?= e($r['machine'] ?: '—') ?></td>
      <td><?= status_badge($r['status'], ENQUIRY_STATUSES) ?></td>
      <td><?= e($r['created_at']) ?></td>
    </tr>
  <?php endforeach; ?>
</table>
<?= pager($page, $total, $filters) ?>
<?php admin_foot();
