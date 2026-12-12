<?php
/** Admin page shell: navigation filtered by role, flash messages and shared markup. */

function admin_boot(): void
{
    if (!is_installed()) {
        redirect('../install.php');
    }
    session_boot();
}

function admin_head(string $title, ?array $user, string $active = ''): void
{
    $items = [
        ['index.php', 'Dashboard', null, 'dashboard'],
        ['orders.php', 'Orders', 'orders', 'orders'],
        ['enquiries.php', 'Enquiries', 'enquiries', 'enquiries'],
        ['products.php', 'Products', 'catalogue', 'products'],
        ['settings.php', 'Settings', 'settings', 'settings'],
        ['users.php', 'Users', 'users', 'users'],
        ['audit.php', 'Audit log', 'audit', 'audit'],
    ];
    ?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title><?= e($title) ?> | Proline admin</title>
  <link rel="stylesheet" href="assets/admin.css">
</head>
<body>
<header class="topbar">
  <strong>Proline admin</strong>
  <?php if ($user): ?>
    <span class="who"><?= e($user['name']) ?> (<?= e(ROLE_LABELS[$user['role']] ?? $user['role']) ?>)</span>
  <?php endif; ?>
</header>
<?php if ($user): ?>
<div class="layout">
  <nav class="sidebar" aria-label="Admin">
    <?php foreach ($items as [$href, $label, $perm, $key]):
        if ($perm !== null && !can($perm, $user)) { continue; } ?>
      <a href="<?= e($href) ?>" class="<?= $active === $key ? 'on' : '' ?>"><?= e($label) ?></a>
    <?php endforeach; ?>
    <a href="account.php" class="<?= $active === 'account' ? 'on' : '' ?>">My account</a>
    <form method="post" action="logout.php">
      <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
      <button type="submit" class="linkbtn">Log out</button>
    </form>
  </nav>
  <main class="content">
<?php else: ?>
<main class="content narrow">
<?php endif;
    foreach (take_flashes() as [$type, $message]): ?>
    <div class="flash flash-<?= e($type) ?>"><?= e($message) ?></div>
    <?php endforeach;
}

function admin_foot(): void
{
    echo "  </main>\n</div>\n</body>\n</html>\n";
}
