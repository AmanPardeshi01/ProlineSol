<?php
/**
 * Image uploads for product and group photos. Files are checked by content,
 * not by the client-supplied name, and are renamed with random names.
 */
const UPLOAD_SUBDIRS = ['products', 'groups'];
const ALLOWED_IMAGE_TYPES = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
];

/** Saves an uploaded image and returns its path relative to the backend root, such as uploads/products/x.jpg. */
function store_image_upload(array $file, string $subdir): string
{
    if (!in_array($subdir, UPLOAD_SUBDIRS, true)) {
        throw new ValidationError('Unknown upload location.');
    }
    $error = $file['error'] ?? UPLOAD_ERR_NO_FILE;
    if ($error !== UPLOAD_ERR_OK) {
        throw new ValidationError('The image could not be uploaded. Choose a file under 2 MB.');
    }
    $maxBytes = (int) (config('app.upload_max_bytes') ?: 2097152);
    if (($file['size'] ?? 0) > $maxBytes) {
        throw new ValidationError('The image must be 2 MB or smaller.');
    }
    $mime = (new finfo(FILEINFO_MIME_TYPE))->file($file['tmp_name']);
    if (!isset(ALLOWED_IMAGE_TYPES[$mime])) {
        throw new ValidationError('Only JPEG, PNG or WebP images are allowed.');
    }
    if (@getimagesize($file['tmp_name']) === false) {
        throw new ValidationError('The file is not a valid image.');
    }

    $dir = BACKEND_ROOT . '/uploads/' . $subdir;
    if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) {
        throw new ValidationError('The upload folder is not writable.');
    }
    $name = bin2hex(random_bytes(12)) . '.' . ALLOWED_IMAGE_TYPES[$mime];
    if (!move_uploaded_file($file['tmp_name'], $dir . '/' . $name)) {
        throw new ValidationError('The image could not be saved.');
    }
    return 'uploads/' . $subdir . '/' . $name;
}

/** Deletes an uploaded file if it lives inside uploads/. Ignores anything else. */
function delete_upload(?string $relativePath): void
{
    if ($relativePath === null || !str_starts_with($relativePath, 'uploads/')) {
        return;
    }
    $full = realpath(BACKEND_ROOT . '/' . $relativePath);
    $root = realpath(BACKEND_ROOT . '/uploads');
    if ($full !== false && $root !== false && str_starts_with($full, $root . DIRECTORY_SEPARATOR)) {
        @unlink($full);
    }
}
