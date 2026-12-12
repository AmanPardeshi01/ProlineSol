<?php
/** POST: submit an order request from the cart. No payment is taken. */
require dirname(__DIR__) . '/lib/bootstrap.php';

if (!is_installed()) {
    json_error('Service not configured.', 503);
}
api_cors();
require_post();
$body = read_json_body();

// Honeypot: bots fill hidden fields. Answer as if saved, store nothing.
if (text_in($body, 'website', 200) !== '') {
    json_response(['ok' => true, 'reference' => 'PRL-' . strtoupper(bin2hex(random_bytes(4)))]);
}

if (!rate_limit_allow('order', 5, 10)) {
    json_error('Too many requests. Please try again in a few minutes, or use WhatsApp.', 429);
}

try {
    $order = validate_order($body);
} catch (ValidationError $e) {
    json_error($e->getMessage());
}

$pdo = db();
$pdo->beginTransaction();
try {
    $reference = new_order_reference();
    $orderId = db_insert(
        'INSERT INTO orders
           (reference, status, name, company, phone, email, gstin, address, city, pincode,
            required_by, notes, consent_at, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)',
        [
            $reference, 'new', $order['name'], $order['company'], $order['phone'], $order['email'],
            $order['gstin'] ?: null, $order['address'], $order['city'], $order['pincode'],
            $order['required_by'] ?: null, $order['notes'] ?: null, client_ip_hash(),
        ]
    );
    foreach ($order['items'] as $item) {
        db_exec(
            'INSERT INTO order_items (order_id, product_id, product_name, group_title, qty, note)
             VALUES (?, ?, ?, ?, ?, ?)',
            [$orderId, $item['product_id'], $item['product_name'], $item['group_title'], $item['qty'], $item['note'] ?: null]
        );
    }
    $pdo->commit();
} catch (Throwable $e) {
    $pdo->rollBack();
    error_log('Order save failed: ' . $e->getMessage());
    json_error('We could not save your order right now. Please use WhatsApp or call us.', 500);
}

audit('order_received', 'order', $orderId, ['lines' => count($order['items'])], null);

$lines = [];
foreach ($order['items'] as $item) {
    $note = $item['note'] !== '' ? ' (' . $item['note'] . ')' : '';
    $lines[] = '- ' . $item['product_name'] . ' x ' . $item['qty'] . $note;
}
$body = implode("\n", [
    'New order request ' . $reference,
    '',
    'Company: ' . $order['company'],
    'Contact: ' . $order['name'] . ' | ' . $order['phone'] . ' | ' . $order['email'],
    'GSTIN: ' . ($order['gstin'] ?: '-'),
    'Deliver to: ' . $order['address'] . ', ' . $order['city'] . ' ' . $order['pincode'],
    'Required by: ' . ($order['required_by'] ?: '-'),
    '',
    'Products:',
    ...$lines,
    '',
    'Notes: ' . ($order['notes'] ?: '-'),
    '',
    'Open in admin: ' . admin_link('order.php?id=' . $orderId),
]);
notify_staff('New order request ' . $reference, $body);

json_response(['ok' => true, 'reference' => $reference]);
