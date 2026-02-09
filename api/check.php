<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

if (!empty($_SESSION['user_id']) && !empty($_SESSION['login'])) {
    echo json_encode(['ok' => true, 'login' => $_SESSION['login']]);
} else {
    echo json_encode(['ok' => false]);
}
