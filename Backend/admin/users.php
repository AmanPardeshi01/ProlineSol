<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('users');
$me = (int) $user['id'];

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $action = (string) ($_POST['action'] ?? '');

    if ($action === 'create') {
        $name = text_in($_POST, 'name', 120);
        $email = strtolower(text_in($_POST, 'email', 190));
        $role = (string) ($_POST['role'] ?? '');
        $password = (string) ($_POST['password'] ?? '');
        $passwordError = validate_password($password);

        if ($name === '') {
            flash('error', 'Enter the user\'s name.');
        } elseif (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            flash('error', 'Enter a valid email address.');
        } elseif (!isset(ROLE_LABELS[$role])) {
            flash('error', 'Choose a role.');
        } elseif ($passwordError !== null) {
            flash('error', $passwordError);
        } elseif (db_val('SELECT id FROM users WHERE email = ?', [$email]) !== null) {
            flash('error', 'A user with this email already exists.');
        } else {
            $newId = db_insert(
                'INSERT INTO users (name, email, password_hash, role, active) VALUES (?, ?, ?, ?, 1)',
                [$name, $email, password_hash($password, PASSWORD_DEFAULT), $role]
            );
            audit('user_created', 'user', $newId, ['role' => $role]);
            flash('success', 'User created. Share the password with them through a secure channel.');
        }
    }

    if ($action === 'toggle') {
        $targetId = (int) ($_POST['id'] ?? 0);
        $target = db_one('SELECT id, role, active FROM users WHERE id = ?', [$targetId]);
        if ($target === null) {
            flash('error', 'User not found.');
        } elseif ($targetId === $me) {
            flash('error', 'You cannot deactivate your own account.');
        } elseif ((int) $target['active'] === 1 && $target['role'] === 'owner'
            && (int) db_val("SELECT COUNT(*) FROM users WHERE role = 'owner' AND active = 1") <= 1) {
            flash('error', 'At least one active owner is required.');
        } else {
            db_exec('UPDATE users SET active = 1 - active WHERE id = ?', [$targetId]);
            audit('user_toggled', 'user', $targetId);
            flash('success', 'User access updated.');
        }
    }

    if ($action === 'reset') {
        $targetId = (int) ($_POST['id'] ?? 0);
        $password = (string) ($_POST['password'] ?? '');
        $passwordError = validate_password($password);
        if ($passwordError !== null) {
            flash('error', $passwordError);
        } elseif (db_val('SELECT id FROM users WHERE id = ?', [$targetId]) === null) {
            flash('error', 'User not found.');
        } else {
            db_exec('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $targetId]);
            audit('password_reset', 'user', $targetId);
            flash('success', 'Password changed. Any existing sessions for this user stay signed in until they expire.');
        }
    }

    redirect('users.php');
}

$users = db_all('SELECT id, name, email, role, active, last_login_at FROM users ORDER BY active DESC, name');

admin_head('Users', $user, 'users');
?>
<h1>Users</h1>
<p class="muted">Roles: Owner has full access. Catalogue editor manages products and categories. Sales and orders manages orders and enquiries.</p>

<table>
  <tr><th>Name</th><th>Email</th><th>Role</th><th>Access</th><th>Last sign-in</th><th>Actions</th></tr>
  <?php foreach ($users as $u):
      $isMe = (int) $u['id'] === $me;
  ?>
    <tr>
      <td><?= e($u['name']) ?><?= $isMe ? ' <span class="muted">(you)</span>' : '' ?></td>
      <td><?= e($u['email']) ?></td>
      <td><?= e(ROLE_LABELS[$u['role']] ?? $u['role']) ?></td>
      <td><?= (int) $u['active'] ? 'Active' : 'Disabled' ?></td>
      <td><?= e($u['last_login_at'] ?: 'Never') ?></td>
      <td>
        <?php if (!$isMe): ?>
        <form method="post" class="actions">
          <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
          <input type="hidden" name="action" value="toggle">
          <input type="hidden" name="id" value="<?= (int) $u['id'] ?>">
          <button class="btn light" type="submit"><?= (int) $u['active'] ? 'Disable' : 'Enable' ?></button>
        </form>
        <?php endif; ?>
        <details>
          <summary>Reset password</summary>
          <form method="post" class="actions" style="margin-top:.5rem">
            <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="action" value="reset">
            <input type="hidden" name="id" value="<?= (int) $u['id'] ?>">
            <input type="password" name="password" minlength="12" autocomplete="new-password" required placeholder="New password (12+ characters)">
            <button class="btn" type="submit">Set password</button>
          </form>
        </details>
      </td>
    </tr>
  <?php endforeach; ?>
</table>

<h2>Add user</h2>
<form method="post" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="action" value="create">
  <label>Name
    <input name="name" maxlength="120" required>
  </label>
  <label>Email
    <input type="email" name="email" maxlength="190" required>
  </label>
  <label>Role
    <select name="role">
      <?php foreach (ROLE_LABELS as $key => $label): ?>
        <option value="<?= e($key) ?>"><?= e($label) ?></option>
      <?php endforeach; ?>
    </select>
  </label>
  <label>Initial password (12 characters or more)
    <input type="password" name="password" minlength="12" autocomplete="new-password" required>
  </label>
  <div class="actions" style="margin-top:1rem">
    <button class="btn" type="submit">Create user</button>
  </div>
</form>
<?php admin_foot();
