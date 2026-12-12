<?php
/**
 * Input validation for public submissions. Every rule that the storefront
 * relies on is enforced here, on the server.
 * Throws ValidationError with a message that is safe to show to customers.
 */

const MAX_ORDER_LINES = 50;
const MAX_ORDER_QTY = 999;

function validate_contact(array $b): array
{
    $c = [
        'name' => text_in($b, 'name', 120),
        'company' => text_in($b, 'company', 160),
        'phone' => text_in($b, 'phone', 30),
        'email' => text_in($b, 'email', 160),
    ];
    if ($c['name'] === '' || $c['company'] === '' || $c['phone'] === '' || $c['email'] === '') {
        throw new ValidationError('Please fill in all required fields.');
    }
    if (filter_var($c['email'], FILTER_VALIDATE_EMAIL) === false) {
        throw new ValidationError('Please enter a valid email.');
    }
    $digits = preg_replace('/\D/', '', $c['phone']);
    if (!preg_match('/^[0-9+()\-\s]+$/', $c['phone']) || strlen($digits) < 8 || strlen($digits) > 15) {
        throw new ValidationError('Please enter a valid phone number.');
    }
    if (($b['consent'] ?? null) !== true) {
        throw new ValidationError('Please accept the consent statement.');
    }
    return $c;
}

function validate_order(array $b): array
{
    $c = validate_contact($b);
    $c['gstin'] = strtoupper(text_in($b, 'gstin', 15));
    $c['address'] = text_in($b, 'address', 300);
    $c['city'] = text_in($b, 'city', 100);
    $c['pincode'] = text_in($b, 'pincode', 6);
    $c['required_by'] = text_in($b, 'requiredBy', 10);
    $c['notes'] = text_in($b, 'notes', 1000);

    if ($c['address'] === '' || $c['city'] === '' || $c['pincode'] === '') {
        throw new ValidationError('Please fill in all required fields.');
    }
    if (!preg_match('/^\d{6}$/', $c['pincode'])) {
        throw new ValidationError('Please enter a valid 6-digit PIN code.');
    }
    if ($c['gstin'] !== '' && !preg_match('/^[0-9A-Z]{15}$/', $c['gstin'])) {
        throw new ValidationError('Please enter a valid GSTIN.');
    }
    if ($c['required_by'] !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $c['required_by'])) {
        throw new ValidationError('Please enter a valid date.');
    }

    $rawItems = $b['items'] ?? null;
    if (!is_array($rawItems) || count($rawItems) === 0) {
        throw new ValidationError('Your cart is empty.');
    }
    if (count($rawItems) > MAX_ORDER_LINES) {
        throw new ValidationError('An order request can include up to ' . MAX_ORDER_LINES . ' products.');
    }

    $items = [];
    foreach ($rawItems as $raw) {
        if (!is_array($raw)) {
            throw new ValidationError('Invalid cart.');
        }
        $publicId = is_string($raw['productId'] ?? null) ? $raw['productId'] : '';
        $qty = filter_var($raw['qty'] ?? null, FILTER_VALIDATE_INT, [
            'options' => ['min_range' => 1, 'max_range' => MAX_ORDER_QTY],
        ]);
        if ($qty === false) {
            throw new ValidationError('Please check the quantities in your cart.');
        }
        // Names come from the database, never from the client.
        $row = db_one(
            'SELECT p.id, p.name, g.title AS group_title
               FROM products p JOIN product_groups g ON g.id = p.group_id
              WHERE p.public_id = ? AND p.active = 1 AND g.active = 1',
            [$publicId]
        );
        if ($row === null) {
            throw new ValidationError('One or more products in your cart are no longer available.');
        }
        $items[] = [
            'product_id' => (int) $row['id'],
            'product_name' => $row['name'],
            'group_title' => $row['group_title'],
            'qty' => (int) $qty,
            'note' => text_in($raw, 'note', 300),
        ];
    }
    $c['items'] = $items;
    return $c;
}

function validate_enquiry(array $b): array
{
    $c = validate_contact($b);
    $type = ($b['type'] ?? '') === 'amc' ? 'amc' : 'general';
    $c['type'] = $type;
    $c['machine'] = text_in($b, 'machine', 300);
    $c['message'] = text_in($b, 'message', 2000);
    if ($c['message'] === '') {
        throw new ValidationError('Please fill in all required fields.');
    }
    return $c;
}
