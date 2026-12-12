<?php
/** Key-value business settings edited in the admin (company details, notification address, order prefix). */

const SETTING_KEYS = [
    'company_name' => 'Company name',
    'company_address' => 'Registered address',
    'company_phone' => 'Public phone',
    'company_email' => 'Public email',
    'whatsapp_number' => 'WhatsApp number (digits, with country code)',
    'gstin' => 'GSTIN',
    'pan' => 'PAN',
    'notification_email' => 'Notification email (receives new orders and enquiries)',
    'order_prefix' => 'Order reference prefix',
];

function setting(string $key, ?string $default = null): ?string
{
    $value = db_val('SELECT v FROM settings WHERE k = ?', [$key]);
    return $value === null ? $default : (string) $value;
}

function setting_set(string $key, string $value): void
{
    db_exec(
        'INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)',
        [$key, $value]
    );
}
