<?php
require dirname(__DIR__) . '/lib/bootstrap.php';
require_once BACKEND_ROOT . '/lib/admin.php';
admin_boot();
$user = require_perm('settings');

const SETTING_LIMITS = [
    'company_name' => 160, 'company_address' => 300, 'company_phone' => 30, 'company_email' => 190,
    'whatsapp_number' => 15, 'gstin' => 15, 'pan' => 10, 'notification_email' => 190, 'order_prefix' => 8,
];

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    csrf_verify();
    $values = [];
    $errors = [];
    foreach (SETTING_KEYS as $key => $label) {
        $values[$key] = text_in($_POST, $key, SETTING_LIMITS[$key]);
    }
    $values['order_prefix'] = strtoupper($values['order_prefix']);

    if ($values['company_name'] === '') {
        $errors[] = 'Enter the company name.';
    }
    if ($values['notification_email'] === '' || filter_var($values['notification_email'], FILTER_VALIDATE_EMAIL) === false) {
        $errors[] = 'Enter a valid notification email. New orders and enquiries are sent here.';
    }
    if ($values['company_email'] !== '' && filter_var($values['company_email'], FILTER_VALIDATE_EMAIL) === false) {
        $errors[] = 'Enter a valid public email, or leave it empty.';
    }
    if ($values['whatsapp_number'] !== '' && !preg_match('/^\d{8,15}$/', $values['whatsapp_number'])) {
        $errors[] = 'WhatsApp number must contain only digits, with the country code, for example 919876543210.';
    }
    if ($values['gstin'] !== '' && !preg_match('/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/', $values['gstin'])) {
        $errors[] = 'GSTIN format is not valid.';
    }
    if ($values['pan'] !== '' && !preg_match('/^[A-Z]{5}[0-9]{4}[A-Z]$/', $values['pan'])) {
        $errors[] = 'PAN format is not valid.';
    }
    if (!preg_match('/^[A-Z0-9]{2,8}$/', $values['order_prefix'])) {
        $errors[] = 'Order prefix must be 2 to 8 letters or digits.';
    }

    if ($errors) {
        flash('error', implode(' ', $errors));
        redirect('settings.php');
    }

    foreach ($values as $key => $value) {
        setting_set($key, $value);
    }
    audit('settings_updated', 'settings', null, ['keys' => array_keys($values)]);
    flash('success', 'Settings saved.');
    redirect('settings.php');
}

admin_head('Settings', $user, 'settings');
?>
<h1>Settings</h1>
<p class="muted">These details identify the business and control where staff notifications are sent. Changing the order prefix affects only new order references.</p>

<form method="post" class="card">
  <input type="hidden" name="_csrf" value="<?= e(csrf_token()) ?>">
  <?php foreach (SETTING_KEYS as $key => $label):
      $type = str_contains($key, 'email') ? 'email' : 'text';
      $value = setting($key, '') ?? '';
  ?>
    <label><?= e($label) ?>
      <input type="<?= e($type) ?>" name="<?= e($key) ?>" maxlength="<?= (int) SETTING_LIMITS[$key] ?>" value="<?= e($value) ?>"
        <?= in_array($key, ['company_name', 'notification_email', 'order_prefix'], true) ? 'required' : '' ?>>
    </label>
  <?php endforeach; ?>
  <div class="actions" style="margin-top:1rem">
    <button class="btn" type="submit">Save settings</button>
  </div>
</form>
<?php admin_foot();
