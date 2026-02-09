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

if ($login === '' || !preg_match('/\S/', $login) || $password === '' || !preg_match('/\S/', $password)) {
    echo json_encode(['ok' => false, 'error' => 'Введите логин и пароль']);
    exit;
}

require_once __DIR__ . '/db.php';
try {
    $pdo = getDb();
} catch (Throwable $e) {
    echo json_encode(['ok' => false, 'error' => 'Ошибка подключения к БД']);
    exit;
}

$stmt = $pdo->prepare('SELECT id, password_hash FROM users WHERE login = ? LIMIT 1');
$stmt->execute([$login]);
$row = $stmt->fetch();

if (!$row || !password_verify($password, $row['password_hash'])) {
    echo json_encode(['ok' => false, 'error' => 'Неверный логин или пароль']);
    exit;
}

$_SESSION['user_id'] = (int) $row['id'];
$_SESSION['login'] = $login;

echo json_encode(['ok' => true, 'login' => $login]);
