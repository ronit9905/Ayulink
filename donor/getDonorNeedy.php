<?php
header('Content-Type: application/json');

$conn = mysqli_connect("localhost", "root", "", "ayulink");
if (!$conn) {
    echo json_encode(["success" => false, "error" => "Database connection failed"]);
    exit;
}

$donors = [];
$needy  = [];

// Fetch donors
$donorQuery = mysqli_query($conn, "SELECT * FROM donor ORDER BY id DESC");
while ($row = mysqli_fetch_assoc($donorQuery)) {
    $donors[] = $row;
}

// Fetch needy
$needyQuery = mysqli_query($conn, "SELECT * FROM needy ORDER BY id DESC");
while ($row = mysqli_fetch_assoc($needyQuery)) {
    $needy[] = $row;
}

mysqli_close($conn);

echo json_encode(["success" => true, "donors" => $donors, "needy" => $needy]);
?>
