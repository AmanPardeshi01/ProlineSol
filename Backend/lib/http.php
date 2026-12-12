<?php
/** Request and response helpers shared by the API and the admin. */

class ValidationError extends RuntimeException {}

const MAX_JSON_BYTES = 65536;

function json_response(array $data, int $status = 200, bool $cacheable = false): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: ' . ($cacheable ? 'public, max-age=300' : 'no-store'));
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function json_error(string $message, int $status = 400): void
{
    json_response(['ok' => false, 'error' => $message], $status);
}

/** Answers CORS preflight and sets headers for origins listed in config app.cors_origins. */
function api_cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = (array) config('app.cors_origins');
    if ($origin !== '' && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
        header('Vary: Origin');
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function require_post(): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        json_error('Method not allowed.', 405);
    }
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input', false, null, 0, MAX_JSON_BYTES + 1);
    if ($raw === false || strlen($raw) > MAX_JSON_BYTES) {
        json_error('Request is too large.', 413);
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        json_error('Invalid request.');
    }
    return $data;
}

/** Returns a trimmed string from an array, capped at $max characters. Non-strings become ''. */
function text_in(array $src, string $key, int $max): string
{
    $value = $src[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }
    return mb_substr(trim($value), 0, $max);
}

/** HTML-escapes any value for output in admin templates. */
function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function redirect(string $location): void
{
    header('Location: ' . $location);
    exit;
}

/** Keyed hash of the client IP. Raw IPs are never stored. */
function client_ip_hash(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    return hash_hmac('sha256', $ip, (string) config('app.secret'));
}

function is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['SERVER_PORT'] ?? '') === '443');
}

function money(?string $value): string
{
    return $value === null || $value === '' ? '' : number_format((float) $value, 2, '.', ',');
}
