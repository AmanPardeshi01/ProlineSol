<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('orders');

[$where, $params] = order_filter($_GET);
[$page, $offset] = page_window();
$total = (int) db_val("SELECT COUNT(*) FROM orders o $where", $params);
$rows = db_all(
    "SELECT o.id, o.reference, o.status, o.company, o.name, o.created_at, o.anonymised,
            (SELECT COUNT(*) FROM order_items i WHERE i.order_id = o.id) AS line_count
       FROM orders o $where
      ORDER BY o.created_at DESC, o.id DESC
      LIMIT " . PER_PAGE . " OFFSET $offset",
    $params
);

$filters = ['status' => $_GET['status'] ?? '', 'q' => text_in($_GET, 'q', 100)];
admin_head('Orders', $user, 'orders');
?>
<h1>Order requests</h1>
<form method="get" class="toolbar">
  <label>Status
    <select name="status">
      <option value="">All</option>
      <?php foreach (ORDER_STATUSES as $key => $label): ?>
        <option value="<?= e($key) ?>" <?= $filters['status'] === $key ? 'selected' : '' ?>><?= e($label) ?></option>
      <?php endforeach; ?>
    </select>
  </label>
  <label>Search
    <input type="search" name="q" value="<?= e($filters['q']) ?>" placeholder="Reference, company, email or phone">
  </label>
  <button class="btn" type="submit">Apply</button>
  <a class="btn light" href="orders_export.php?<?= e(http_build_query($filters)) ?>">Export CSV</a>
</form>

<table>
  <tr><th>Reference</th><th>Company</th><th>Contact</th><th>Status</th><th>Lines</th><th>Received</th></tr>
  <?php if (!$rows): ?>
    <tr><td colspan="6" class="muted">No orders match these filters.</td></tr>
  <?php endif; ?>
  <?php foreach ($rows as $r): ?>
    <tr>
      <td><a href="order.php?id=<?= (int) $r['id'] ?>"><?= e($r['reference']) ?></a></td>
      <td><?= e($r['company']) ?><?= (int) $r['anonymised'] ? ' <span class="muted">(removed)</span>' : '' ?></td>
      <td><?= e($r['name']) ?></td>
      <td><?= status_badge($r['status'], ORDER_STATUSES) ?></td>
      <td><?= (int) $r['line_count'] ?></td>
      <td><?= e($r['created_at']) ?></td>
    </tr>
  <?php endforeach; ?>
</table>
<?= pager($page, $total, $filters) ?>
<?php admin_foot();