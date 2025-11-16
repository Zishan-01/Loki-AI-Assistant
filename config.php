<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "loki";

$conn = mysqli_connect($servername, $username, $password, $database);

if (!$conn) {
    // die("Connection failed: " . mysqli_connect_error());
}

$conn->set_charset('utf8mb4');

// Start session if not started already
if (session_status() === PHP_SESSION_NONE) {
    // persistent 30 days (adjust for production and use secure cookies over HTTPS)
    $lifetime = 60 * 60 * 24 * 30;
    session_set_cookie_params([
        'lifetime' => $lifetime,
        'path' => '/',
        'domain' => '',      // set domain in production
        'secure' => false,   // set true on HTTPS
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();
}
?>