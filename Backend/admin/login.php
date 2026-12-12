<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();

if (current_user() !== null) {
    redirect('index.php');
}

$error = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $error = attempt_login(text_in($_POST, 'email', 190), (string) ($_POST['password'] ?? ''));
    if ($error === null) {
        redirect('index.php');
    }
}

admin_head('Sign in', null);
?>
<h1>Sign in</h1>
<?php inline_error($error); ?>
<form method="post" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <label>Email <input type="email" name="email" required autocomplete="username"></label>
  <label>Password <input type="password" name="password" required autocomplete="current-password"></label>
  <button class="btn" type="submit">Sign in</button>
</form>
<?php admin_foot();
