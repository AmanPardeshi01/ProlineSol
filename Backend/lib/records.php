<?php
/** Helpers shared by the public order and enquiry endpoints. */

/** Creates an order reference such as PRL-20261209-A1B2C3 that does not already exist. */
function new_order_reference(): string
{
    $prefix = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string) setting('order_prefix', 'PRL')) ?: 'PRL');
    for ($attempt = 0; $attempt < 5; $attempt++) {
        $ref = sprintf('%s-%s-%s', $prefix, date('Ymd'), strtoupper(bin2hex(random_bytes(3))));
        if (db_val('SELECT id FROM orders WHERE reference = ?', [$ref]) === null) {
            return $ref;
        }
    }
    throw new RuntimeException('Could not allocate an order reference.');
}

/** Absolute link to an admin page, built from the request host. Used in staff notification emails. */
function admin_link(string $page): string
{
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    $scheme = is_https() ? 'https' : 'http';
    return $scheme . '://' . $host . rtrim((string) config('app.public_base'), '/') . '/admin/' . $page;
}
