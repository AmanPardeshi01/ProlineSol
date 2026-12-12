<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_login();

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $current = (string) ($_POST['current'] ?? '');
    $new = (string) ($_POST['password'] ?? '');
    $confirm = (string) ($_POST['confirm'] ?? '');
    $hash = db_val('SELECT password_hash FROM users WHERE id = ?', [(int) $user['id']]);

    if ($hash === null || !password_verify($current, (string) $hash)) {
        flash('error', 'The current password is not correct.');
    } elseif (($error = validate_password($new)) !== null) {
        flash('error', $error);
    } elseif (!hash_equals($new, $confirm)) {
        flash('error', 'The new passwords do not match.');
    } elseif (password_verify($new, (string) $hash)) {
        flash('error', 'Choose a password different from the current one.');
    } else {
        db_exec('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), (int) $user['id']]);
        session_regenerate_id(true);
        audit('password_changed', 'user', (int) $user['id']);
        flash('success', 'Password changed.');
    }
    redirect('account.php');
}

admin_head('My account', $user, 'account');
?>
<h1>My account</h1>
<p class="muted">Signed in as <?= e($user['email']) ?>. Role: <?= e(ROLE_LABELS[$user['role']] ?? $user['role']) ?>.</p>

<form method="post" class="card" style="max-width:520px">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <h2>Change password</h2>
  <label>Current password
    <input type="password" name="current" autocomplete="current-password" required>
  </label>
  <label>New password (12 characters or more)
    <input type="password" name="password" minlength="12" autocomplete="new-password" required>
  </label>
  <label>Confirm new password
    <input type="password" name="confirm" minlength="12" autocomplete="new-password" required>
  </label>
  <div class="actions" style="margin-top:1rem">
    <button class="btn" type="submit">Change password</button>
  </div>
</form>
<?php admin_foot();
