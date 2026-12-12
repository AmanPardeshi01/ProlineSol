<?php
/** CSV export of orders matching the current filters. Includes quoted prices where entered. */
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
require_perm('orders');

[$where, $params] = order_filter($_GET);
$orders = db_all(
    "SELECT o.id, o.reference, o.status, o.created_at, o.company, o.name, o.phone, o.email,
            o.gstin, o.address, o.city, o.pincode, o.required_by, o.notes, o.anonymised
       FROM orders o $where ORDER BY o.created_at DESC, o.id DESC LIMIT 5000",
    $params
);

header('Content-Type: text/csv; charset=UTF-8');
header('Content-Disposition: attachment; filename="orders-' . date('Ymd-His') . '.csv"');
header('Cache-Control: no-store');

$out = fopen('php://output', 'w');
fwrite($out, "\xEF\xBB\xBF"); // UTF-8 byte order mark so Excel reads Indian characters correctly
fputcsv($out, ['Reference', 'Received', 'Status', 'Company', 'Contact', 'Phone', 'Email', 'GSTIN',
    'Address', 'City', 'PIN', 'Required by', 'Products (qty, quoted price)', 'Notes']);

$itemStmt = db()->prepare('SELECT product_name, qty, quoted_price FROM order_items WHERE order_id = ? ORDER BY id');
foreach ($orders as $o) {
    $itemStmt->execute([(int) $o['id']]);
    $parts = [];
    foreach ($itemStmt->fetchAll() as $i) {
        $price = $i['quoted_price'] !== null ? ' @ ' . $i['quoted_price'] : '';
        $parts[] = $i['product_name'] . ' x' . $i['qty'] . $price;
    }
    fputcsv($out, [
        $o['reference'], $o['created_at'], ORDER_STATUSES[$o['status']] ?? $o['status'],
        $o['company'], $o['name'], $o['phone'], $o['email'], $o['gstin'],
        $o['address'], $o['city'], $o['pincode'], $o['required_by'],
        implode('; ', $parts), $o['notes'],
    ]);
}
fclose($out);
exit;
