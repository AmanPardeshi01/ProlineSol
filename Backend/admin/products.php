<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('catalogue');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $action = (string) ($_POST['action'] ?? '');
    $id = (int) ($_POST['id'] ?? 0);

    if ($action === 'toggle_group' && $id > 0) {
        db_exec('UPDATE product_groups SET active = 1 - active WHERE id = ?', [$id]);
        audit('group_toggled', 'group', $id);
        flash('success', 'Category visibility updated.');
    }
    if ($action === 'toggle_product' && $id > 0) {
        db_exec('UPDATE products SET active = 1 - active WHERE id = ?', [$id]);
        audit('product_toggled', 'product', $id);
        flash('success', 'Product visibility updated.');
    }
    if ($action === 'delete_product' && $id > 0) {
        $row = db_one('SELECT image_path FROM products WHERE id = ?', [$id]);
        if ($row !== null) {
            delete_upload($row['image_path']);
            db_exec('DELETE FROM products WHERE id = ?', [$id]);
            audit('product_deleted', 'product', $id);
            flash('success', 'Product deleted. Past orders keep the product name they recorded.');
        }
    }
    if ($action === 'delete_group' && $id > 0) {
        $row = db_one('SELECT image_path FROM product_groups WHERE id = ?', [$id]);
        $count = (int) db_val('SELECT COUNT(*) FROM products WHERE group_id = ?', [$id]);
        if ($row === null) {
            flash('error', 'Category not found.');
        } elseif ($count > 0) {
            flash('error', "This category still has $count product(s). Delete or move them before deleting the category.");
        } else {
            delete_upload($row['image_path']);
            db_exec('DELETE FROM product_groups WHERE id = ?', [$id]);
            audit('group_deleted', 'group', $id);
            flash('success', 'Category deleted.');
        }
        redirect('products.php');
    }
    redirect('products.php' . (isset($_POST['group']) && ctype_digit((string) $_POST['group']) ? '?group=' . (int) $_POST['group'] : ''));
}

$groups = db_all(
    'SELECT g.id, g.slug, g.title, g.active, g.sort_order,
            (SELECT COUNT(*) FROM products p WHERE p.group_id = g.id) AS product_count
       FROM product_groups g
      ORDER BY g.sort_order, g.id'
);

$groupFilter = isset($_GET['group']) && ctype_digit((string) $_GET['group']) ? (int) $_GET['group'] : 0;
$where = $groupFilter > 0 ? 'WHERE p.group_id = ?' : '';
$params = $groupFilter > 0 ? [$groupFilter] : [];
$products = db_all(
    "SELECT p.id, p.name, p.part_number, p.brand, p.brand_authorised, p.active, p.image_path, g.title AS group_title
       FROM products p JOIN product_groups g ON g.id = p.group_id
       $where
      ORDER BY g.sort_order, g.id, p.sort_order, p.id",
    $params
);

admin_head('Products', $user, 'products');
?>
<h1>Products</h1>
<p class="muted">Hide keeps an item in the admin but off the website. Delete removes it permanently. A category's web address is set when it is created and cannot be changed afterwards. A category can be deleted only when it has no products.</p>

<h2>Categories</h2>
<p><a class="btn green" href="group.php?new=1">Add category</a></p>
<table>
  <tr><th>Category</th><th>Products</th><th>Visible</th><th>Actions</th></tr>
  <?php if (!$groups): ?>
    <tr><td colspan="4" class="muted">No categories yet. Add one to start adding products.</td></tr>
  <?php endif; ?>
  <?php foreach ($groups as $g): ?>
    <tr>
      <td><a href="group.php?id=<?= (int) $g['id'] ?>"><?= e($g['title']) ?></a> <span class="muted">/products/<?= e($g['slug']) ?></span></td>
      <td><?= (int) $g['product_count'] ?></td>
      <td><?= (int) $g['active'] ? 'Yes' : 'Hidden' ?></td>
      <td>
        <div class="actions">
          <form method="post">
            <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="action" value="toggle_group">
            <input type="hidden" name="id" value="<?= (int) $g['id'] ?>">
            <button class="btn light" type="submit"><?= (int) $g['active'] ? 'Hide' : 'Show' ?></button>
          </form>
          <form method="post" onsubmit="return confirm('Delete this category permanently? It must have no products.');">
            <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="action" value="delete_group">
            <input type="hidden" name="id" value="<?= (int) $g['id'] ?>">
            <button class="btn danger" type="submit">Delete</button>
          </form>
        </div>
      </td>
    </tr>
  <?php endforeach; ?>
</table>

<h2>Products</h2>
<form method="get" class="toolbar">
  <label>Category
    <select name="group">
      <option value="0">All categories</option>
      <?php foreach ($groups as $g): ?>
        <option value="<?= (int) $g['id'] ?>" <?= $groupFilter === (int) $g['id'] ? 'selected' : '' ?>><?= e($g['title']) ?></option>
      <?php endforeach; ?>
    </select>
  </label>
  <button class="btn" type="submit">Filter</button>
  <a class="btn green" href="product.php?new=1">Add product</a>
</form>

<table>
  <tr><th>Product</th><th>Category</th><th>Part no.</th><th>Brand shown</th><th>Image</th><th>Visible</th><th>Actions</th></tr>
  <?php if (!$products): ?>
    <tr><td colspan="7" class="muted">No products in this view.</td></tr>
  <?php endif; ?>
  <?php foreach ($products as $p): ?>
    <tr>
      <td><a href="product.php?id=<?= (int) $p['id'] ?>"><?= e($p['name']) ?></a></td>
      <td><?= e($p['group_title']) ?></td>
      <td><?= e($p['part_number'] ?: '—') ?></td>
      <td><?= (int) $p['brand_authorised'] && $p['brand'] ? e($p['brand']) : '<span class="muted">Hidden</span>' ?></td>
      <td><?= $p['image_path'] ? 'Yes' : '<span class="muted">None</span>' ?></td>
      <td><?= (int) $p['active'] ? 'Yes' : 'Hidden' ?></td>
      <td>
        <div class="actions">
          <form method="post">
            <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="action" value="toggle_product">
            <input type="hidden" name="id" value="<?= (int) $p['id'] ?>">
            <input type="hidden" name="group" value="<?= (int) $groupFilter ?>">
            <button class="btn light" type="submit"><?= (int) $p['active'] ? 'Hide' : 'Show' ?></button>
          </form>
          <form method="post" onsubmit="return confirm('Delete this product permanently? This cannot be undone.');">
            <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
            <input type="hidden" name="action" value="delete_product">
            <input type="hidden" name="id" value="<?= (int) $p['id'] ?>">
            <input type="hidden" name="group" value="<?= (int) $groupFilter ?>">
            <button class="btn danger" type="submit">Delete</button>
          </form>
        </div>
      </td>
    </tr>
  <?php endforeach; ?>
</table>
<?php admin_foot();
