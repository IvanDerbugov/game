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

if (empty($_SESSION['user_id'])) {
    echo json_encode(['ok' => false, 'error' => 'Войдите в аккаунт']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['ok' => false, 'error' => 'Метод не разрешён']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true) ?? [];
$coins = isset($data['coins']) ? (int) $data['coins'] : 0;
$mutants = isset($data['purchasedMutants']) && is_array($data['purchasedMutants']) ? $data['purchasedMutants'] : [];
$nextBonusAt = isset($data['nextBonusAt']) ? (int) $data['nextBonusAt'] : null;

if ($coins < 0) $coins = 0;
$mutantsJson = json_encode($mutants);

require_once __DIR__ . '/db.php';
try {
    $pdo = getDb();
    $stmt = $pdo->prepare('INSERT INTO user_game_save (user_id, coins, mutants_json, next_bonus_at, updated_at)
        VALUES (?, ?, ?, ?, NOW())
        ON DUPLICATE KEY UPDATE coins = VALUES(coins), mutants_json = VALUES(mutants_json),
        next_bonus_at = VALUES(next_bonus_at), updated_at = NOW()');
    $stmt->execute([$_SESSION['user_id'], $coins, $mutantsJson, $nextBonusAt ?: null]);
} catch (Throwable $e) {
    echo json_encode(['ok' => false, 'error' => 'Ошибка сохранения']);
    exit;
}

echo json_encode(['ok' => true]);
