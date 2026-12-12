<?php
/**
 * Shared bootstrap for the Proline backend. Loaded by every public endpoint,
 * admin page and the installer. Keep this file free of side effects.
 */

define('BACKEND_ROOT', dirname(__DIR__));
define('CONFIG_FILE', BACKEND_ROOT . '/config/config.php');
define('INSTALL_LOCK', BACKEND_ROOT . '/config/install.lock');

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);
date_default_timezone_set('Asia/Kolkata');

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');

function is_installed(): bool
{
    return is_file(CONFIG_FILE) && is_file(INSTALL_LOCK);
}

/** Reads a value from config/config.php using dot notation, for example config('db.host'). */
function config(?string $key = null): mixed
{
    static $cfg = null;
    if ($cfg === null) {
        if (!is_file(CONFIG_FILE)) {
            throw new RuntimeException('The backend is not installed. Open install.php first.');
        }
        $cfg = require CONFIG_FILE;
    }
    if ($key === null) {
        return $cfg;
    }
    $value = $cfg;
    foreach (explode('.', $key) as $part) {
        if (!is_array($value) || !array_key_exists($part, $value)) {
            return null;
        }
        $value = $value[$part];
    }
    return $value;
}

require_once BACKEND_ROOT . '/lib/db.php';
require_once BACKEND_ROOT . '/lib/http.php';
require_once BACKEND_ROOT . '/lib/auth.php';
require_once BACKEND_ROOT . '/lib/audit.php';
require_once BACKEND_ROOT . '/lib/ratelimit.php';
require_once BACKEND_ROOT . '/lib/mail.php';
require_once BACKEND_ROOT . '/lib/settings.php';
require_once BACKEND_ROOT . '/lib/uploads.php';
require_once BACKEND_ROOT . '/lib/validate.php';
require_once BACKEND_ROOT . '/lib/catalogue.php';
require_once BACKEND_ROOT . '/lib/records.php';
