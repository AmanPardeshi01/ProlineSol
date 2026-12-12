<?php
/**
 * Admin authentication, roles, CSRF protection, login throttling and flash messages.
 */

const LOGIN_MAX_FAILURES = 5;
const LOGIN_WINDOW_MINUTES = 15;
const PASSWORD_MIN_LENGTH = 12;

const ROLE_LABELS = [
    'owner' => 'Owner',
    'editor' => 'Catalogue editor',
    'sales' => 'Sales and orders',
];

/** Which roles may use each area of the admin. */
const PERMISSIONS = [
    'orders' => ['owner', 'sales'],
    'enquiries' => ['owner', 'sales'],
    'catalogue' => ['owner', 'editor'],
    'settings' => ['owner'],
    'users' => ['owner'],
    'audit' => ['owner'],
];

function session_boot(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    session_name('proline_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

function destroy_session(): void
{
    session_boot();
    $_SESSION = [];
    $params = session_get_cookie_params();
    setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
    session_destroy();
}

function current_user(): ?array
{
    static $user = false;
    if ($user !== false) {
        return $user;
    }
    session_boot();
    $uid = $_SESSION['uid'] ?? null;
    if (!$uid) {
        return $user = null;
    }
    $idleMinutes = (int) (config('app.session_idle_minutes') ?: 30);
    if (isset($_SESSION['last']) && time() - (int) $_SESSION['last'] > $idleMinutes * 60) {
        destroy_session();
        return $user = null;
    }
    $row = db_one('SELECT id, name, email, role, active FROM users WHERE id = ?', [(int) $uid]);
    if (!$row || (int) $row['active'] !== 1) {
        destroy_session();
        return $user = null;
    }
    $_SESSION['last'] = time();
    return $user = $row;
}

function require_login(): array
{
    $user = current_user();
    if ($user === null) {
        redirect('login.php');
    }
    return $user;
}

function can(string $permission, ?array $user = null): bool
{
    $user ??= current_user();
    if ($user === null) {
        return false;
    }
    return in_array($user['role'], PERMISSIONS[$permission] ?? [], true);
}

function require_perm(string $permission): array
{
    $user = require_login();
    if (!can($permission, $user)) {
        http_response_code(403);
        echo 'Access denied. Your role does not include this area.';
        exit;
    }
    return $user;
}

/** Returns an error message on failure, or null on success. */
function attempt_login(string $email, string $password): ?string
{
    $ip = client_ip_hash();
    $failures = db_val(
        'SELECT failures FROM login_attempts WHERE ip_hash = ? AND window_start > NOW() - INTERVAL ' . LOGIN_WINDOW_MINUTES . ' MINUTE',
        [$ip]
    );
    if ($failures !== null && (int) $failures >= LOGIN_MAX_FAILURES) {
        return 'Too many failed attempts. Try again in ' . LOGIN_WINDOW_MINUTES . ' minutes.';
    }

    $user = db_one('SELECT id, password_hash, active FROM users WHERE email = ?', [mb_strtolower(trim($email))]);
    $valid = $user !== null
        && (int) $user['active'] === 1
        && password_verify($password, $user['password_hash']);

    if (!$valid) {
        db_exec(
            'INSERT INTO login_attempts (ip_hash, failures, window_start) VALUES (?, 1, NOW())
             ON DUPLICATE KEY UPDATE
               failures = IF(window_start > NOW() - INTERVAL ' . LOGIN_WINDOW_MINUTES . ' MINUTE, failures + 1, 1),
               window_start = IF(window_start > NOW() - INTERVAL ' . LOGIN_WINDOW_MINUTES . ' MINUTE, window_start, NOW())',
            [$ip]
        );
        audit('login_failed');
        return 'Invalid email or password.';
    }

    db_exec('DELETE FROM login_attempts WHERE ip_hash = ?', [$ip]);
    session_boot();
    session_regenerate_id(true);
    $_SESSION['uid'] = (int) $user['id'];
    $_SESSION['last'] = time();
    unset($_SESSION['csrf']);
    db_exec('UPDATE users SET last_login_at = NOW() WHERE id = ?', [(int) $user['id']]);
    audit('login', 'user', (int) $user['id'], [], (int) $user['id']);
    return null;
}

function logout_user(): void
{
    audit('logout');
    destroy_session();
}

function csrf_token(): string
{
    session_boot();
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf'];
}

/** Stops the request unless the form carries the session's CSRF token. */
function csrf_verify(): void
{
    $sent = $_POST['_csrf'] ?? '';
    if (!is_string($sent) || !hash_equals(csrf_token(), $sent)) {
        http_response_code(419);
        echo 'Your session has expired. Go back, refresh the page and try again.';
        exit;
    }
}

function flash(string $type, string $message): void
{
    session_boot();
    $_SESSION['flash'][] = [$type, $message];
}

function take_flashes(): array
{
    session_boot();
    $items = $_SESSION['flash'] ?? [];
    unset($_SESSION['flash']);
    return $items;
}

function validate_password(string $password): ?string
{
    if (mb_strlen($password) < PASSWORD_MIN_LENGTH) {
        return 'Password must be at least ' . PASSWORD_MIN_LENGTH . ' characters.';
    }
    return null;
}
