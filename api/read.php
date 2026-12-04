<?php
// Member 3: Read feature
require_once '../config/db.php';

// Only allow GET requests
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Optional search text (?search=...)
$search = trim($_GET['search'] ?? '');

try {
    if ($search !== '') {
        // Search by name or course using a prepared statement
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level, created_at
             FROM students
             WHERE name LIKE ? OR course LIKE ?
             ORDER BY name'
        );
        $like = '%' . $search . '%';
        $stmt->execute([$like, $like]);
    } else {
        $stmt = $pdo->prepare(
            'SELECT id, name, course, year_level, created_at
             FROM students
             ORDER BY name'
        );
        $stmt->execute();
    }

    respond([
        'success' => true,
        'data' => $stmt->fetchAll()
    ]);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to load students.'
    ], 500);
}