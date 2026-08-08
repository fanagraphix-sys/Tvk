<?php
// db_connect.php
$servername = "localhost";
$username = "root"; // Default XAMPP/WAMP username
$password = "";     // Default XAMPP/WAMP password
$dbname = "tvk_database"; // The database we will create

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname;charset=utf8", $username, $password);
    // Set the PDO error mode to exception
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    // Return a JSON error if connection fails (useful for AJAX calls)
    die(json_encode([
        'status' => 'error',
        'message' => 'Database connection failed: ' . $e->getMessage()
    ]));
}
?>
