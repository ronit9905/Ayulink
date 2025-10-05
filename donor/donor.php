<?php
session_start();
error_reporting(E_ALL);
ini_set('display_errors', 1);

$conn = mysqli_connect("localhost", "root", "", "ayulink");
if (!$conn) {
    echo json_encode(["success" => false, "error" => "Database connection failed"]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === "POST") {
    $name        = mysqli_real_escape_string($conn, $_POST['name']);
    $phone       = mysqli_real_escape_string($conn, $_POST['phone']);
    $blood_group = mysqli_real_escape_string($conn, $_POST['blood_group']);
    $city        = mysqli_real_escape_string($conn, $_POST['city']);
    $hospital    = mysqli_real_escape_string($conn, $_POST['hospital']);
    $doctor      = mysqli_real_escape_string($conn, $_POST['doctor']);

    $query = "INSERT INTO donor (name, phone, blood_group, city, hospital, doctor) 
              VALUES ('$name','$phone','$blood_group','$city','$hospital','$doctor')";

    if (mysqli_query($conn, $query)) {
        $id = mysqli_insert_id($conn);
        echo json_encode([
            "success" => true,
            "id" => $id,
            "name" => $name,
            "phone" => $phone,
            "blood_group" => $blood_group,
            "city" => $city,
            "hospital" => $hospital,
            "doctor" => $doctor
        ]);
    } else {
        echo json_encode(["success" => false, "error" => mysqli_error($conn)]);
    }
} else {
    echo json_encode(["success" => false, "error" => "Only POST requests allowed"]);
}

mysqli_close($conn);
?>
