<?php
session_start();
header('Content-Type: application/json');

if(!isset($_SESSION['user'])) {
    echo json_encode(['error' => 'Not logged in']);
    exit;
}

$conn = mysqli_connect("localhost", "root", "", "ayulink");
if(!$conn){
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

$username = $_SESSION['user'];

// Fetch user details from database
$query = "SELECT username, email FROM users WHERE username='$username'";
$result = mysqli_query($conn, $query);

if(mysqli_num_rows($result) > 0){
    $user = mysqli_fetch_assoc($result);
    echo json_encode($user);
} else {
    echo json_encode(['error' => 'User not found']);
}

mysqli_close($conn);
?>
