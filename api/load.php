<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

if (empty($_SESSION['user_id'])) {
    echo json_encode(['ok' => false, 'error' => 'Войдите в аккаунт']);
    exit;
}

require_once __DIR__ . '/db.php';
try {
    $pdo = getDb();
    $stmt = $pdo->prepare('SELECT coins, mutants_json, next_bonus_at FROM user_game_save WHERE user_id = ? LIMIT 1');
    $stmt->execute([$_SESSION['user_id']]);
    $row = $stmt->fetch();
} catch (Throwable $e) {
    echo json_encode(['ok' => false, 'error' => 'Ошибка загрузки']);
    exit;
}

if (!$row) {
    echo json_encode(['ok' => true, 'coins' => 0, 'purchasedMutants' => [], 'nextBonusAt' => null]);
    exit;
}

$mutants = json_decode($row['mutants_json'], true);
if (!is_array($mutants)) $mutants = [];

echo json_encode([
    'ok' => true,
    'coins' => (int) $row['coins'],
    'purchasedMutants' => $mutants,
    'nextBonusAt' => $row['next_bonus_at'] ? (int) $row['next_bonus_at'] : null
]);
