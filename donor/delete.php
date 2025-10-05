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
    $id   = isset($_POST['id']) ? intval($_POST['id']) : 0;
    $type = isset($_POST['type']) ? $_POST['type'] : "";

    if ($id <= 0 || ($type !== "donor" && $type !== "needy")) {
        echo json_encode(["success" => false, "error" => "Invalid ID or type"]);
        exit;
    }

    // Choose table based on type
    $table = ($type === "donor") ? "donor" : "needy";

    $query = "DELETE FROM $table WHERE id = $id";

    if (mysqli_query($conn, $query)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "error" => mysqli_error($conn)]);
    }
} else {
    echo json_encode(["success" => false, "error" => "Only POST allowed"]);
}

mysqli_close($conn);
?>
