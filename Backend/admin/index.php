<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_login();

$stats = [];
if (can('orders', $user)) {
    $stats['New orders'] = (int) db_val("SELECT COUNT(*) FROM orders WHERE status = 'new'");
    $stats['Orders this week'] = (int) db_val('SELECT COUNT(*) FROM orders WHERE created_at >= NOW() - INTERVAL 7 DAY');
}
if (can('enquiries', $user)) {
    $stats['Open enquiries'] = (int) db_val("SELECT COUNT(*) FROM enquiries WHERE status IN ('new','in_progress')");
}
if (can('catalogue', $user)) {
    $stats['Active products'] = (int) db_val('SELECT COUNT(*) FROM products WHERE active = 1');
}

admin_head('Dashboard', $user, 'dashboard');
?>
<h1>Dashboard</h1>
<div class="grid3">
  <?php foreach ($stats as $label => $value): ?>
    <div class="card"><div class="muted"><?= e($label) ?></div><div class="stat"><?= e($value) ?></div></div>
  <?php endforeach; ?>
</div>

<?php if (can('orders', $user)): ?>
<h2>Recent orders</h2>
<table>
  <tr><th>Reference</th><th>Company</th><th>Status</th><th>Products</th><th>Received</th></tr>
  <?php foreach (db_all('SELECT o.id, o.reference, o.company, o.status, o.created_at,
                         (SELECT COUNT(*) FROM order_items i WHERE i.order_id = o.id) AS line_count
                         FROM orders o ORDER BY o.created_at DESC, o.id DESC LIMIT 8') as $o): ?>
    <tr>
      <td><a href="order.php?id=<?= (int) $o['id'] ?>"><?= e($o['reference']) ?></a></td>
      <td><?= e($o['company']) ?></td>
      <td><?= status_badge($o['status'], ORDER_STATUSES) ?></td>
      <td><?= (int) $o['line_count'] ?></td>
      <td><?= e($o['created_at']) ?></td>
    </tr>
  <?php endforeach; ?>
</table>
<?php endif; ?>

<?php if (can('enquiries', $user)): ?>
<h2>Recent enquiries</h2>
<table>
  <tr><th>Company</th><th>Type</th><th>Status</th><th>Received</th></tr>
  <?php foreach (db_all('SELECT id, company, type, status, created_at FROM enquiries ORDER BY created_at DESC, id DESC LIMIT 8') as $q): ?>
    <tr>
      <td><a href="enquiry.php?id=<?= (int) $q['id'] ?>"><?= e($q['company']) ?></a></td>
      <td><?= e($q['type'] === 'amc' ? 'AMC' : 'General') ?></td>
      <td><?= status_badge($q['status'], ENQUIRY_STATUSES) ?></td>
      <td><?= e($q['created_at']) ?></td>
    </tr>
  <?php endforeach; ?>
</table>
<?php endif;

admin_foot();