<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('audit');

$action = substr(preg_replace('/[^a-z_]/', '', (string) ($_GET['action'] ?? '')), 0, 40);
$where = $action !== '' ? 'WHERE a.action = ?' : '';
$params = $action !== '' ? [$action] : [];
[$page, $offset] = page_window();
$total = (int) db_val("SELECT COUNT(*) FROM audit_log a $where", $params);
$rows = db_all(
    "SELECT a.id, a.created_at, a.action, a.entity, a.entity_id, a.details, u.name AS actor
       FROM audit_log a LEFT JOIN users u ON u.id = a.user_id
       $where
      ORDER BY a.id DESC
      LIMIT " . PER_PAGE . " OFFSET $offset",
    $params
);

admin_head('Audit log', $user, 'audit');
?>
<h1>Audit log</h1>
<p class="muted">Records who changed what and when. Customer personal details are never written here.</p>

<form method="get" class="toolbar">
  <label>Action (exact name, for example order_status)
    <input name="action" maxlength="40" value="<?= e($action) ?>">
  </label>
  <button class="btn" type="submit">Filter</button>
</form>

<table>
  <tr><th>When</th><th>Staff user</th><th>Action</th><th>Record</th><th>Details</th></tr>
  <?php if (!$rows): ?>
    <tr><td colspan="5" class="muted">No entries.</td></tr>
  <?php endif; ?>
  <?php foreach ($rows as $r): ?>
    <tr>
      <td><?= e($r['created_at']) ?></td>
      <td><?= e($r['actor'] ?: 'System or public visitor') ?></td>
      <td><?= e($r['action']) ?></td>
      <td><?= e($r['entity'] ? $r['entity'] . ' #' . $r['entity_id'] : '—') ?></td>
      <td class="item-note"><?= e($r['details'] ?: '—') ?></td>
    </tr>
  <?php endforeach; ?>
</table>
<?= pager($page, $total, ['action' => $action]) ?>
<?php admin_foot();
