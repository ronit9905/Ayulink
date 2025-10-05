<?php
// login.php
session_start();
$conn = mysqli_connect("localhost", "root", "", "ayulink");

if(isset($_POST['username']) && isset($_POST['password'])){
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Fetch user from DB
    $query = "SELECT * FROM users WHERE username='$username'";
    $result = mysqli_query($conn, $query);

    if(mysqli_num_rows($result) > 0){
        $user = mysqli_fetch_assoc($result);

        // Verify hashed password
        if(password_verify($password, $user['password'])){
            $_SESSION['user'] = $username;
            header("Location: ../dashboard/dashboard.html");
            exit;
        } else {
            echo "<script>alert('Invalid password!'); window.location='login.html';</script>";
        }
    } else {
        echo "<script>alert('User not found!'); window.location='login.html';</script>";
    }
}
?>
