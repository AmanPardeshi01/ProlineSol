<?php
/** POST: submit a general or AMC enquiry from the website forms. */
require dirname(__DIR__) . '/lib/bootstrap.php';

if (!is_installed()) {
    json_error('Service not configured.', 503);
}
api_cors();
require_post();
$body = read_json_body();

// Honeypot: bots fill hidden fields. Answer as if saved, store nothing.
if (text_in($body, 'website', 200) !== '') {
    json_response(['ok' => true]);
}

if (!rate_limit_allow('enquiry', 5, 10)) {
    json_error('Too many requests. Please try again in a few minutes, or use WhatsApp.', 429);
}

try {
    $enq = validate_enquiry($body);
} catch (ValidationError $e) {
    json_error($e->getMessage());
}

try {
    $enquiryId = db_insert(
        'INSERT INTO enquiries (type, status, name, company, phone, email, machine, message, consent_at, ip_hash)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?)',
        [
            $enq['type'], 'new', $enq['name'], $enq['company'], $enq['phone'], $enq['email'],
            $enq['machine'] ?: null, $enq['message'], client_ip_hash(),
        ]
    );
} catch (Throwable $e) {
    error_log('Enquiry save failed: ' . $e->getMessage());
    json_error('We could not send your enquiry right now. Please use WhatsApp or call us.', 500);
}

audit('enquiry_received', 'enquiry', $enquiryId, ['type' => $enq['type']], null);

$label = $enq['type'] === 'amc' ? 'AMC enquiry' : 'Enquiry';
notify_staff('New ' . $label, implode("\n", [
    'New ' . strtolower($label) . ' #' . $enquiryId,
    '',
    'Company: ' . $enq['company'],
    'Contact: ' . $enq['name'] . ' | ' . $enq['phone'] . ' | ' . $enq['email'],
    'Machine: ' . ($enq['machine'] ?: '-'),
    '',
    $enq['message'],
    '',
    'Open in admin: ' . admin_link('enquiry.php?id=' . $enquiryId),
]));

json_response(['ok' => true]);
