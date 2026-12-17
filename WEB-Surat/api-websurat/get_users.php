<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

include 'koneksi.php';

$query = "SELECT id, nim, nama FROM users WHERE role != 'admin' OR role IS NULL ORDER BY id DESC";
$result = mysqli_query($conn, $query);

$users = [];
if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $users[] = $row;
    }
}

echo json_encode([
    "success" => true,
    "data" => $users
]);
?>