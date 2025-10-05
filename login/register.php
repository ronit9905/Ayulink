<?php
// register.php
session_start();
$conn = mysqli_connect("localhost", "root", "", "ayulink");

if(isset($_POST['username']) && isset($_POST['email']) && isset($_POST['password']) && isset($_POST['cpassword'])){
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $cpassword = $_POST['cpassword'];

    if($password != $cpassword){
        echo "<script>alert('Passwords do not match!'); window.location='register.html';</script>";
        exit;
    }

    // Check if username or email already exists
    $check = mysqli_query($conn, "SELECT * FROM users WHERE username='$username' OR email='$email'");
    if(mysqli_num_rows($check) > 0){
        echo "<script>alert('Username or Email already exists!'); window.location='register.html';</script>";
        exit;
    }

    // Hash the password
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);

    // Insert user into database
    $query = "INSERT INTO users(username, email, password) VALUES('$username','$email','$hashedPassword')";
    if(mysqli_query($conn, $query)){
        echo "<script>alert('Registration Successful! Please login.'); window.location='login.html';</script>";
    } else {
        echo "<script>alert('Error! Try again.'); window.location='register.html';</script>";
    }
}
?>
