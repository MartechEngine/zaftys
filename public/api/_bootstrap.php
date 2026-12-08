<?php

require_once __DIR__ . '/_config.php';
require_once __DIR__ . '/_mail.php';
require_once __DIR__ . '/_rate-limit.php';

$allowedOrigin = 'https://zaftys.com';
$reqOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($reqOrigin === 'http://localhost:8080' || $reqOrigin === 'http://127.0.0.1:8080' || $reqOrigin === 'http://localhost:5173') {
    $allowedOrigin = $reqOrigin;
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
    header('Vary: Origin');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Content-Type: application/json');
    echo json_encode(['success' => false, 'error' => 'Method Not Allowed']);
    exit;
}

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: ' . $allowedOrigin);
header('Vary: Origin');
header('Access-Control-Allow-Headers: Content-Type');
