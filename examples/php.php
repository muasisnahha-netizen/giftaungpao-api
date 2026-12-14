<?php
declare(strict_types=1);

$apiUrl = 'https://YOUR-API-DOMAIN.com/api';

$payload = [
    'phone' => '08XXXXXXXX',
    'voucher_id' => 'YOUR_VOUCHER_ID',
];

$ch = curl_init($apiUrl);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 10,
    CURLOPT_TIMEOUT => 30,
]);

$body = curl_exec($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

if ($body === false) {
    throw new RuntimeException('API connection failed: ' . $error);
}

$result = json_decode($body, true);
if (!is_array($result)) {
    throw new RuntimeException('Invalid JSON response; HTTP ' . $httpCode);
}

if (($result['success'] ?? false) === true) {
    echo 'Received amount: ' . ($result['data']['amount'] ?? 'unknown');
} else {
    echo 'API error [' . ($result['code'] ?? 'UNKNOWN') . ']: '
        . ($result['message'] ?? 'No message');
}

// IMPORTANT:
// If the API returns CLAIM_OUTCOME_UNKNOWN, check the voucher status
// before sending another claim. Do not retry automatically.
