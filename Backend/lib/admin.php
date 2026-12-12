<?php
/** Shared helpers for admin pages: labels, filters, pagination and badges. */
require_once BACKEND_ROOT . '/lib/layout.php';

const ORDER_STATUSES = [
    'new' => 'New',
    'quoted' => 'Quoted',
    'confirmed' => 'Confirmed',
    'dispatched' => 'Dispatched',
    'closed' => 'Closed',
    'cancelled' => 'Cancelled',
];
const ENQUIRY_STATUSES = [
    'new' => 'New',
    'in_progress' => 'In progress',
    'closed' => 'Closed',
    'spam' => 'Spam',
];
/** Icon names accepted by the storefront. Must match the Icon type in the frontend. */
const ICON_NAMES = [
    'cpu', 'cog', 'bolt', 'wrench', 'shield', 'leaf', 'panel', 'calendar', 'alert',
    'report', 'search', 'phone', 'mail', 'pin', 'user', 'globe', 'clock',
];
const PER_PAGE = 25;

/** Category slugs become public web addresses. These names are reserved for the storefront's fallback page. */
const RESERVED_SLUGS = ['_shell'];

/** Turns a category title into a URL slug such as "pneumatic-valves". Returns an empty string if nothing usable remains. */
function slugify(string $text): string
{
    $slug = preg_replace('/[^a-z0-9]+/', '-', strtolower($text)) ?? '';
    return rtrim(substr(trim($slug, '-'), 0, 60), '-');
}

function status_badge(string $status, array $labels): string
{
    return '<span class="badge badge-' . e($status) . '">' . e($labels[$status] ?? $status) . '</span>';
}

/** Returns [current page number, row offset]. */
function page_window(): array
{
    $page = max(1, (int) ($_GET['page'] ?? 1));
    return [$page, ($page - 1) * PER_PAGE];
}

function pager(int $page, int $total, array $query): string
{
    $pages = max(1, (int) ceil($total / PER_PAGE));
    if ($pages <= 1) {
        return '';
    }
    $base = e(http_build_query($query));
    $html = '<nav class="pager">';
    if ($page > 1) {
        $html .= '<a href="?' . $base . '&amp;page=' . ($page - 1) . '">Previous</a>';
    }
    $html .= '<span>Page ' . $page . ' of ' . $pages . '</span>';
    if ($page < $pages) {
        $html .= '<a href="?' . $base . '&amp;page=' . ($page + 1) . '">Next</a>';
    }
    return $html . '</nav>';
}

/** Builds WHERE clause and parameters for the orders list, shared by the list and the CSV export. */
function order_filter(array $in): array
{
    $where = [];
    $params = [];
    if (isset(ORDER_STATUSES[$in['status'] ?? ''])) {
        $where[] = 'o.status = ?';
        $params[] = $in['status'];
    }
    $q = text_in($in, 'q', 100);
    if ($q !== '') {
        $like = '%' . $q . '%';
        $where[] = '(o.reference LIKE ? OR o.company LIKE ? OR o.email LIKE ? OR o.phone LIKE ?)';
        array_push($params, $like, $like, $like, $like);
    }
    return [$where ? 'WHERE ' . implode(' AND ', $where) : '', $params];
}

function enquiry_filter(array $in): array
{
    $where = [];
    $params = [];
    if (isset(ENQUIRY_STATUSES[$in['status'] ?? ''])) {
        $where[] = 'status = ?';
        $params[] = $in['status'];
    }
    if (($in['type'] ?? '') === 'amc' || ($in['type'] ?? '') === 'general') {
        $where[] = 'type = ?';
        $params[] = $in['type'];
    }
    $q = text_in($in, 'q', 100);
    if ($q !== '') {
        $like = '%' . $q . '%';
        $where[] = '(company LIKE ? OR name LIKE ? OR email LIKE ? OR phone LIKE ?)';
        array_push($params, $like, $like, $like, $like);
    }
    return [$where ? 'WHERE ' . implode(' AND ', $where) : '', $params];
}

/** Opens WhatsApp chat with an Indian number. Assumes 10-digit numbers are +91. */
function whatsapp_url(string $phone): string
{
    $digits = preg_replace('/\D/', '', $phone);
    if (strlen($digits) === 10) {
        $digits = '91' . $digits;
    }
    return 'https://wa.me/' . $digits;
}

/** Shows the form-level error or success box inside a page. */
function inline_error(?string $message): void
{
    if ($message !== null && $message !== '') {
        echo '<div class="flash flash-error">' . e($message) . '</div>';
    }
}
