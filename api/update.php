<?php
// Member 4: Update feature
require_once '../config/db.php';

// Only allow PUT requests
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Get JSON input
$data = getJsonInput();

$id = $data['id'] ?? null;
$name = is_string($data['name'] ?? null) ? trim($data['name']) : '';
$course = is_string($data['course'] ?? null) ? trim($data['course']) : '';
$year_level = $data['year_level'] ?? null;

// Validate id
if (filter_var($id, FILTER_VALIDATE_INT) === false || (int)$id < 1) {
    respond([
        'success' => false,
        'message' => 'A valid student id is required.'
    ], 400);
}

// Validate required fields
if ($name === '' || $course === '' || $year_level === null || $year_level === '') {
    respond([
        'success' => false,
        'message' => 'All fields are required and must be valid.'
    ], 400);
}

// Validate year level
if (
    filter_var($year_level, FILTER_VALIDATE_INT) === false ||
    (int)$year_level < 1 ||
    (int)$year_level > 5
) {
    respond([
        'success' => false,
        'message' => 'Year level must be between 1 and 5.'
    ], 400);
}

try {
    // Check that the student exists (rowCount() is 0 when nothing changed,
    // so we check existence separately to return a proper 404)
    $check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
    $check->execute([(int)$id]);

    if (!$check->fetch()) {
        respond([
            'success' => false,
            'message' => 'Student not found.'
        ], 404);
    }

    // Update using a prepared statement
    $stmt = $pdo->prepare(
        'UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?'
    );
    $stmt->execute([
        $name,
        $course,
        (int)$year_level,
        (int)$id
    ]);

    respond(['success' => true]);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to update student.'
    ], 500);
}