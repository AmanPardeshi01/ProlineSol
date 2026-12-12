<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('catalogue');

$isNew = isset($_GET['new']) || ($_POST['mode'] ?? '') === 'create';
$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);
$group = null;
if (!$isNew) {
    $group = db_one('SELECT * FROM product_groups WHERE id = ?', [$id]);
    if ($group === null) {
        http_response_code(404);
        exit('Category not found.');
    }
}

$form = $group === null ? [
    'slug' => '', 'title' => '', 'summary' => '', 'icon' => 'panel',
    'sort_order' => '0', 'active' => 1, 'image_path' => null,
] : [
    'slug' => $group['slug'], 'title' => $group['title'], 'summary' => $group['summary'],
    'icon' => $group['icon'], 'sort_order' => (string) $group['sort_order'],
    'active' => (int) $group['active'], 'image_path' => $group['image_path'],
];
$error = null;

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $form = [
        'slug' => $isNew ? strtolower(text_in($_POST, 'slug', 60)) : $group['slug'],
        'title' => text_in($_POST, 'title', 160),
        'summary' => text_in($_POST, 'summary', 400),
        'icon' => (string) ($_POST['icon'] ?? ''),
        'sort_order' => trim((string) ($_POST['sort_order'] ?? '0')),
        'active' => isset($_POST['active']) ? 1 : 0,
        'image_path' => $form['image_path'],
    ];
    $removeImage = isset($_POST['remove_image']);

    if ($form['title'] === '') {
        $error = 'Enter a category title.';
    } elseif (!in_array($form['icon'], ICON_NAMES, true)) {
        $error = 'Choose an icon from the list.';
    } elseif (!ctype_digit($form['sort_order']) || (int) $form['sort_order'] > 9999) {
        $error = 'Sort order must be a whole number from 0 to 9999.';
    }

    if ($error === null && $isNew) {
        $slug = $form['slug'] !== '' ? $form['slug'] : slugify($form['title']);
        if (!preg_match('/^[a-z0-9]+(-[a-z0-9]+)*$/', $slug) || strlen($slug) > 60) {
            $error = 'The web address may contain only lowercase letters, numbers and single hyphens, for example "pneumatic-valves". Enter one, or use a title with letters or numbers.';
        } elseif (in_array($slug, RESERVED_SLUGS, true)) {
            $error = 'That web address is reserved. Choose another.';
        } elseif (db_val('SELECT id FROM product_groups WHERE slug = ?', [$slug]) !== null) {
            $error = 'A category with this web address already exists.';
        }
        $form['slug'] = $slug;
    }

    if ($error === null) {
        try {
            $hasUpload = isset($_FILES['image']) && ($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
            if ($hasUpload) {
                $newPath = store_image_upload($_FILES['image'], 'groups');
                delete_upload($group['image_path'] ?? null);
                $form['image_path'] = $newPath;
            } elseif ($removeImage) {
                delete_upload($group['image_path'] ?? null);
                $form['image_path'] = null;
            }
        } catch (ValidationError $ex) {
            $error = $ex->getMessage();
        }
    }

    if ($error === null && $isNew) {
        $newId = db_insert(
            'INSERT INTO product_groups (slug, title, icon, summary, image_path, sort_order, active) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [$form['slug'], $form['title'], $form['icon'], $form['summary'], $form['image_path'], (int) $form['sort_order'], $form['active']]
        );
        audit('group_created', 'group', $newId);
        flash('success', 'Category created. It now appears on the products page.');
        redirect('group.php?id=' . $newId);
    }

    if ($error === null) {
        db_exec(
            'UPDATE product_groups SET title = ?, summary = ?, icon = ?, sort_order = ?, active = ?, image_path = ? WHERE id = ?',
            [$form['title'], $form['summary'], $form['icon'], (int) $form['sort_order'], $form['active'], $form['image_path'], $id]
        );
        audit('group_updated', 'group', $id);
        flash('success', 'Category saved.');
        redirect('group.php?id=' . $id);
    }
}

$title = $isNew ? 'New category' : 'Edit category';
admin_head($title, $user, 'products');
?>
<p><a href="products.php">&larr; All products</a></p>
<h1><?= e($title) ?></h1>
<?php if ($isNew): ?>
  <p class="muted">The web address is created from the slug and cannot be changed later. Leave the slug blank to create it from the title.</p>
<?php else: ?>
  <p class="muted">Web address: /products/<?= e($form['slug']) ?> (fixed). Changes to the title, summary, icon, image or visibility appear on the website immediately.</p>
<?php endif; ?>

<?php inline_error($error); ?>
<form method="post" enctype="multipart/form-data" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <?php if ($isNew): ?>
    <input type="hidden" name="mode" value="create">
  <?php else: ?>
    <input type="hidden" name="id" value="<?= (int) $id ?>">
  <?php endif; ?>

  <label>Title
    <input name="title" maxlength="160" required value="<?= e($form['title']) ?>">
  </label>
  <?php if ($isNew): ?>
    <label>Web address (slug)
      <input name="slug" maxlength="60" value="<?= e($form['slug']) ?>" placeholder="created from the title if blank" autocomplete="off">
    </label>
  <?php endif; ?>
  <label>Summary
    <textarea name="summary" maxlength="400"><?= e($form['summary']) ?></textarea>
  </label>
  <label>Icon
    <select name="icon">
      <?php foreach (ICON_NAMES as $icon): ?>
        <option value="<?= e($icon) ?>" <?= $form['icon'] === $icon ? 'selected' : '' ?>><?= e($icon) ?></option>
      <?php endforeach; ?>
    </select>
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
    <button class="btn" type="submit"><?= $isNew ? 'Create category' : 'Save category' ?></button>
  </div>
</form>

<?php if (!$isNew): ?>
<form method="post" action="products.php" class="card" onsubmit="return confirm('Delete this category permanently? It must have no products.');">
  <h2>Delete category</h2>
  <p class="muted">A category can be deleted only when it has no products. Delete or move its products first.</p>
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="action" value="delete_group">
  <input type="hidden" name="id" value="<?= (int) $id ?>">
  <button class="btn danger" type="submit">Delete category</button>
</form>
<?php endif; ?>
<?php admin_foot();
