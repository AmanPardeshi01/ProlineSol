<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('catalogue');

$isNew = isset($_GET['new']) || ($_POST['mode'] ?? '') === 'create';
$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);
$product = null;
if (!$isNew) {
    $product = db_one('SELECT * FROM products WHERE id = ?', [$id]);
    if ($product === null) {
        http_response_code(404);
        exit('Product not found.');
    }
}

$groups = db_all('SELECT id, title FROM product_groups ORDER BY sort_order, id');
if (!$groups) {
    exit('Create a category before adding products.');
}

$blank = [
    'name' => '', 'group_id' => (string) $groups[0]['id'], 'description' => '', 'part_number' => '',
    'brand' => '', 'brand_authorised' => 0, 'lead_time' => '', 'sort_order' => '0', 'active' => 1,
    'image_path' => null,
];
$form = $product === null ? $blank : [
    'name' => $product['name'], 'group_id' => (string) $product['group_id'],
    'description' => $product['description'], 'part_number' => (string) $product['part_number'],
    'brand' => (string) $product['brand'], 'brand_authorised' => (int) $product['brand_authorised'],
    'lead_time' => (string) $product['lead_time'], 'sort_order' => (string) $product['sort_order'],
    'active' => (int) $product['active'], 'image_path' => $product['image_path'],
];
$error = null;

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    if (($_POST['action'] ?? '') === 'delete' && $product !== null) {
        delete_upload($product['image_path']);
        db_exec('DELETE FROM products WHERE id = ?', [$id]);
        audit('product_deleted', 'product', $id);
        flash('success', 'Product deleted. Past orders keep the product name they recorded.');
        redirect('products.php');
    }
    $form = [
        'name' => text_in($_POST, 'name', 190),
        'group_id' => (string) ($_POST['group_id'] ?? ''),
        'description' => text_in($_POST, 'description', 600),
        'part_number' => text_in($_POST, 'part_number', 80),
        'brand' => text_in($_POST, 'brand', 80),
        'brand_authorised' => isset($_POST['brand_authorised']) ? 1 : 0,
        'lead_time' => text_in($_POST, 'lead_time', 80),
        'sort_order' => trim((string) ($_POST['sort_order'] ?? '0')),
        'active' => isset($_POST['active']) ? 1 : 0,
        'image_path' => $product['image_path'] ?? null,
    ];
    $removeImage = isset($_POST['remove_image']);
    $validGroupIds = array_map(static fn($g) => (string) $g['id'], $groups);

    if ($form['name'] === '') {
        $error = 'Enter a product name.';
    } elseif (!in_array($form['group_id'], $validGroupIds, true)) {
        $error = 'Choose a category.';
    } elseif (!ctype_digit($form['sort_order']) || (int) $form['sort_order'] > 9999) {
        $error = 'Sort order must be a whole number from 0 to 9999.';
    } elseif ($form['brand_authorised'] && $form['brand'] === '') {
        $error = 'Enter the brand name, or untick "Show brand publicly".';
    }

    if ($error === null) {
        try {
            $hasUpload = isset($_FILES['image']) && ($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
            if ($hasUpload) {
                $newPath = store_image_upload($_FILES['image'], 'products');
                delete_upload($product['image_path'] ?? null);
                $form['image_path'] = $newPath;
            } elseif ($removeImage) {
                delete_upload($product['image_path'] ?? null);
                $form['image_path'] = null;
            }
        } catch (ValidationError $ex) {
            $error = $ex->getMessage();
        }
    }

    if ($error === null) {
        $params = [
            (int) $form['group_id'], $form['name'], $form['description'],
            $form['part_number'] !== '' ? $form['part_number'] : null,
            $form['brand'] !== '' ? $form['brand'] : null,
            $form['brand_authorised'],
            $form['lead_time'] !== '' ? $form['lead_time'] : null,
            $form['image_path'], (int) $form['sort_order'], $form['active'],
        ];
        if ($product === null) {
            // Random, non-guessable public id: the storefront and order API refer to products by this value.
            $publicId = 'p' . bin2hex(random_bytes(8));
            $newId = db_insert(
                'INSERT INTO products (public_id, group_id, name, description, part_number, brand, brand_authorised, lead_time, image_path, sort_order, active)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                array_merge([$publicId], $params)
            );
            audit('product_created', 'product', $newId);
            flash('success', 'Product created.');
            redirect('product.php?id=' . $newId);
        }
        db_exec(
            'UPDATE products SET group_id = ?, name = ?, description = ?, part_number = ?, brand = ?, brand_authorised = ?,
                    lead_time = ?, image_path = ?, sort_order = ?, active = ? WHERE id = ?',
            array_merge($params, [$id])
        );
        audit('product_updated', 'product', $id);
        flash('success', 'Product saved.');
        redirect('product.php?id=' . $id);
    }
}

$title = $product === null ? 'Add product' : 'Edit product';
admin_head($title, $user, 'products');
?>
<p><a href="products.php">&larr; All products</a></p>
<h1><?= e($title) ?></h1>
<?php if ($product !== null): ?>
  <p class="muted">Product reference: <?= e($product['public_id']) ?></p>
<?php endif; ?>

<?php inline_error($error); ?>
<form method="post" enctype="multipart/form-data" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <?php if ($product !== null): ?>
    <input type="hidden" name="id" value="<?= (int) $id ?>">
  <?php else: ?>
    <input type="hidden" name="mode" value="create">
  <?php endif; ?>

  <label>Product name
    <input name="name" maxlength="190" required value="<?= e($form['name']) ?>">
  </label>
  <label>Category
    <select name="group_id">
      <?php foreach ($groups as $g): ?>
        <option value="<?= (int) $g['id'] ?>" <?= $form['group_id'] === (string) $g['id'] ? 'selected' : '' ?>><?= e($g['title']) ?></option>
      <?php endforeach; ?>
    </select>
  </label>
  <label>Description
    <textarea name="description" maxlength="600"><?= e($form['description']) ?></textarea>
  </label>
  <label>Part number
    <input name="part_number" maxlength="80" value="<?= e($form['part_number']) ?>">
  </label>
  <label>Brand
    <input name="brand" maxlength="80" value="<?= e($form['brand']) ?>">
  </label>
  <label><input type="checkbox" name="brand_authorised" value="1" <?= $form['brand_authorised'] ? 'checked' : '' ?>> Show brand publicly (only when Proline is an authorised dealer for this brand)</label>
  <label>Typical lead time
    <input name="lead_time" maxlength="80" value="<?= e($form['lead_time']) ?>" placeholder="for example, 3 to 5 working days">
  </label>
  <label>Sort order (lower shows first)
    <input name="sort_order" inputmode="numeric" maxlength="4" value="<?= e($form['sort_order']) ?>">
  </label>
  <label><input type="checkbox" name="active" value="1" <?= $form['active'] ? 'checked' : '' ?>> Visible on the website</label>

  <h2>Image</h2>
  <?php if (!empty($form['image_path'])): ?>
    <p><img src="../<?= e($form['image_path']) ?>" alt="" width="160" style="border-radius:8px"></p>
    <label><input type="checkbox" name="remove_image" value="1"> Remove current image</label>
  <?php else: ?>
    <p class="muted">No image yet. The storefront shows a placeholder.</p>
  <?php endif; ?>
  <label>Upload image (JPEG, PNG or WebP, 2 MB maximum)
    <input type="file" name="image" accept="image/jpeg,image/png,image/webp">
  </label>

  <div class="actions" style="margin-top:1rem">
    <button class="btn" type="submit"><?= $product === null ? 'Create product' : 'Save product' ?></button>
  </div>
</form>

<?php if ($product !== null): ?>
<form method="post" class="card" onsubmit="return confirm('Delete this product permanently? This cannot be undone.');">
  <h2>Delete product</h2>
  <p class="muted">Deleting removes the product from the admin and the website. To keep the record but hide it, untick "Visible on the website" and save. Past orders keep the product name they recorded.</p>
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="id" value="<?= (int) $id ?>">
  <input type="hidden" name="action" value="delete">
  <button class="btn danger" type="submit">Delete product</button>
</form>
<?php endif; ?>
<?php admin_foot();
