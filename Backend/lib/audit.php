<?php
/**
 * Audit trail. Records who did what, never customer personal data.
 * Callers pass identifiers and short non-personal details only.
 */
function audit(string $action, ?string $entity = null, ?int $entityId = null, array $details = [], ?int $userId = null): void
{
    if ($userId === null && session_status() === PHP_SESSION_ACTIVE && isset($_SESSION['uid'])) {
        $userId = (int) $_SESSION['uid'];
    }
    db_exec(
        'INSERT INTO audit_log (user_id, action, entity, entity_id, details, ip_hash) VALUES (?, ?, ?, ?, ?, ?)',
        [
            $userId,
            $action,
            $entity,
            $entityId,
            $details ? json_encode($details, JSON_UNESCAPED_UNICODE) : null,
            client_ip_hash(),
        ]
    );
}
