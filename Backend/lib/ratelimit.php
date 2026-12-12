<?php
/**
 * Fixed-window rate limit per client (hashed IP) and bucket, such as "order" or "enquiry".
 * Returns false when the limit for the current window has been reached.
 */
function rate_limit_allow(string $bucket, int $max, int $windowMinutes): bool
{
    $ip = client_ip_hash();
    $row = db_one(
        "SELECT hits FROM rate_limits WHERE bucket = ? AND ip_hash = ? AND window_start > NOW() - INTERVAL {$windowMinutes} MINUTE",
        [$bucket, $ip]
    );
    if ($row === null) {
        db_exec(
            'INSERT INTO rate_limits (bucket, ip_hash, hits, window_start) VALUES (?, ?, 1, NOW())
             ON DUPLICATE KEY UPDATE hits = 1, window_start = NOW()',
            [$bucket, $ip]
        );
        return true;
    }
    if ((int) $row['hits'] >= $max) {
        return false;
    }
    db_exec('UPDATE rate_limits SET hits = hits + 1 WHERE bucket = ? AND ip_hash = ?', [$bucket, $ip]);
    return true;
}
