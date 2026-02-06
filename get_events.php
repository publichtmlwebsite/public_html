<?php
require_once 'db.php';

header('Content-Type: application/json');

try {
    $stmt = $pdo->query("SELECT * FROM events ORDER BY created_at DESC");
    $events = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Format for frontend (matches existing JS structure)
    // Existing JS expects: { id, src, category, desc }
    // DB has: { id, image_path, category, description }

    $output = array_map(function ($event) {
        return [
            'id' => $event['id'],
            'src' => $event['image_path'],
            'category' => $event['category'],
            'desc' => $event['description']
        ];
    }, $events);

    echo json_encode($output);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
?>