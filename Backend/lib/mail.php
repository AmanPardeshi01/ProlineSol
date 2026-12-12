<?php
/**
 * Staff notifications for new orders and enquiries, sent with PHP mail().
 * A failed send is logged but never fails the customer's submission.
 */
function notify_staff(string $subject, string $body): bool
{
    $to = setting('notification_email');
    if ($to === null || $to === '') {
        error_log('Notification skipped: notification_email is not set.');
        return false;
    }
    $from = (string) config('mail.from');
    $headers = implode("\r\n", [
        'From: ' . $from,
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Mailer: Proline Backend',
    ]);
    $sent = @mail($to, mb_encode_mimeheader($subject, 'UTF-8'), $body, $headers);
    if (!$sent) {
        error_log('Staff notification could not be sent: ' . $subject);
    }
    return $sent;
}
