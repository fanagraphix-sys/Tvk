<?php
// register.php
header('Content-Type: application/json');
require_once 'db_connect.php'; // Include database connection

// Ensure it's a POST request
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Get and sanitize input data
    $fullName = filter_input(INPUT_POST, 'fullName', FILTER_SANITIZE_STRING) ?? '';
    $phone = filter_input(INPUT_POST, 'phone', FILTER_SANITIZE_STRING) ?? '';
    $password = $_POST['password'] ?? '';
    $confirmPassword = $_POST['confirmPassword'] ?? '';
    
    // Basic validation
    if (empty($fullName) || empty($phone) || empty($password)) {
        echo json_encode(['status' => 'error', 'message' => 'All fields are required.']);
        exit;
    }
    
    if ($password !== $confirmPassword) {
        echo json_encode(['status' => 'error', 'message' => 'Passwords do not match.']);
        exit;
    }
    
    // Hash the password securely
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    
    // Optional: Generate a unique Member ID (e.g. TVK-10025)
    // You could also just use the auto-increment database ID
    $memberId = 'TVK-' . rand(10000, 99999); 
    
    try {
        // Check if phone number already exists
        $stmt = $conn->prepare("SELECT id FROM members WHERE phone = :phone");
        $stmt->execute(['phone' => $phone]);
        
        if ($stmt->rowCount() > 0) {
            echo json_encode(['status' => 'error', 'message' => 'This phone number is already registered.']);
            exit;
        }
        
        // Insert new member
        $insertQuery = "INSERT INTO members (member_id, full_name, phone, password_hash) VALUES (:member_id, :full_name, :phone, :password_hash)";
        $stmt = $conn->prepare($insertQuery);
        $stmt->execute([
            'member_id' => $memberId,
            'full_name' => $fullName,
            'phone' => $phone,
            'password_hash' => $hashedPassword
        ]);
        
        // Return success response
        echo json_encode([
            'status' => 'success', 
            'message' => 'Registration successful!',
            'member_id' => $memberId
        ]);
        
    } catch(PDOException $e) {
        // Log error in a real app, send generic error to user
        echo json_encode(['status' => 'error', 'message' => 'Registration failed due to a database error. ' . $e->getMessage()]);
    }

} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid request method.']);
}
?>
