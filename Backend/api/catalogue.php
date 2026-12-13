<?php
/** GET: public catalogue (active groups and products) used by the storefront. */
require dirname(__DIR__) . '/lib/bootstrap.php';

if (!is_installed()) {
    json_error('Service not configured.', 503);
}
api_cors();
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    json_error('Method not allowed.', 405);
}

// Not cached: products and categories changed in the admin must show on the next page load.
json_response(['ok' => true, 'groups' => catalogue_public()], 200, false);
