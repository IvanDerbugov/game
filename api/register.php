<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['ok' => false, 'error' => 'Метод не разрешён']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true) ?? [];
$login = isset($data['login']) ? trim((string) $data['login']) : '';
$password = isset($data['password']) ? (string) $data['password'] : '';

if ($login === '' || !preg_match('/\S/', $login)) {
    echo json_encode(['ok' => false, 'error' => 'Введите логин (хотя бы один символ)']);
    exit;
}
if (strlen($login) > 17) {
    echo json_encode(['ok' => false, 'error' => 'Логин не длиннее 17 символов']);
    exit;
}
if ($password === '' || !preg_match('/\S/', $password)) {
    echo json_encode(['ok' => false, 'error' => 'Введите пароль (хотя бы один символ)']);
    exit;
}

require_once __DIR__ . '/db.php';
try {
    $pdo = getDb();
} catch (Throwable $e) {
    echo json_encode(['ok' => false, 'error' => 'Ошибка подключения к БД']);
    exit;
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $pdo->prepare('INSERT INTO users (login, password_hash, created_at) VALUES (?, ?, NOW())');
try {
    $stmt->execute([$login, $hash]);
} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        echo json_encode(['ok' => false, 'error' => 'Такой логин уже занят']);
        exit;
    }
    throw $e;
}

$userId = (int) $pdo->lastInsertId();
$_SESSION['user_id'] = $userId;
$_SESSION['login'] = $login;

echo json_encode(['ok' => true, 'login' => $login]);
