<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('catalogue');

$id = (int) ($_GET['id'] ?? $_POST['id'] ?? 0);
$group = db_one('SELECT * FROM product_groups WHERE id = ?', [$id]);
if ($group === null) {
    http_response_code(404);
    exit('Category not found.');
}

$form = [
    'title' => $group['title'],
    'summary' => $group['summary'],
    'icon' => $group['icon'],
    'sort_order' => (string) $group['sort_order'],
    'active' => (int) $group['active'],
];
$error = null;

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $form = [
        'title' => text_in($_POST, 'title', 160),
        'summary' => text_in($_POST, 'summary', 400),
        'icon' => (string) ($_POST['icon'] ?? ''),
        'sort_order' => trim((string) ($_POST['sort_order'] ?? '0')),
        'active' => isset($_POST['active']) ? 1 : 0,
    ];
    $removeImage = isset($_POST['remove_image']);

    if ($form['title'] === '') {
        $error = 'Enter a category title.';
    } elseif (!in_array($form['icon'], ICON_NAMES, true)) {
        $error = 'Choose an icon from the list.';
    } elseif (!ctype_digit($form['sort_order']) || (int) $form['sort_order'] > 9999) {
        $error = 'Sort order must be a whole number from 0 to 9999.';
    }

    $imagePath = $group['image_path'];
    if ($error === null) {
        try {
            $hasUpload = isset($_FILES['image']) && ($_FILES['image']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
            if ($hasUpload) {
                $newPath = store_image_upload($_FILES['image'], 'groups');
                delete_upload($imagePath);
                $imagePath = $newPath;
            } elseif ($removeImage && $imagePath !== null) {
                delete_upload($imagePath);
                $imagePath = null;
            }
        } catch (ValidationError $ex) {
            $error = $ex->getMessage();
        }
    }

    if ($error === null) {
        db_exec(
            'UPDATE product_groups SET title = ?, summary = ?, icon = ?, sort_order = ?, active = ?, image_path = ? WHERE id = ?',
            [$form['title'], $form['summary'], $form['icon'], (int) $form['sort_order'], $form['active'], $imagePath, $id]
        );
        audit('group_updated', 'group', $id);
        flash('success', 'Category saved.');
        redirect('group.php?id=' . $id);
    }
    $group['image_path'] = $imagePath;
}

admin_head('Edit category', $user, 'products');
?>
<p><a href="products.php">&larr; All products</a></p>
<h1>Edit category</h1>
<p class="muted">Web address: /products/<?= e($group['slug']) ?> (fixed). Changing the title, summary, image or icon updates the storefront immediately.</p>

<?php inline_error($error); ?>
<form method="post" enctype="multipart/form-data" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <input type="hidden" name="id" value="<?= (int) $id ?>">

  <label>Title
    <input name="title" maxlength="160" required value="<?= e($form['title']) ?>">
  </label>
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
  <?php if (!empty($group['image_path'])): ?>
    <p><img src="../<?= e($group['image_path']) ?>" alt="" width="160" style="border-radius:8px"></p>
    <label><input type="checkbox" name="remove_image" value="1"> Remove current image</label>
  <?php else: ?>
    <p class="muted">No image yet. The storefront shows a placeholder.</p>
  <?php endif; ?>
  <label>Replace image (JPEG, PNG or WebP, 2 MB maximum)
    <input type="file" name="image" accept="image/jpeg,image/png,image/webp">
  </label>

  <div class="actions" style="margin-top:1rem">
    <button class="btn" type="submit">Save category</button>
  </div>
</form>
<?php admin_foot();
