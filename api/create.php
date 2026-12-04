<?php
require_once '../config/db.php';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Get JSON input
$data = getJsonInput();

// Get and sanitize input
$name = trim($data['name'] ?? '');
$course = trim($data['course'] ?? '');
$year_level = $data['year_level'] ?? null;

// Validate required fields and input types
if (
    !is_string($data['name'] ?? null) ||
    !is_string($data['course'] ?? null) ||
    $name === '' ||
    $course === '' ||
    $year_level === null ||
    $year_level === ''
) {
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

// Insert student using a prepared statement
try {
    $stmt = $pdo->prepare(
        'INSERT INTO students (name, course, year_level) VALUES (?, ?, ?)'
    );

    $stmt->execute([
        $name,
        $course,
        (int)$year_level
    ]);

    respond([
        'success' => true,
        'id' => (int)$pdo->lastInsertId()
    ], 201);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to save student.'
    ], 500);
}