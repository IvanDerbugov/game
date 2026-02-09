<?php
$configFile = __DIR__ . '/config.local.php';
if (file_exists($configFile)) {
    $config = require $configFile;
} else {
    $config = [
        'db_host' => 'localhost',
        'db_name' => 'your_database',
        'db_user' => 'your_user',
        'db_pass' => 'your_password',
        'db_charset' => 'utf8mb4',
    ];
}

return $config;
