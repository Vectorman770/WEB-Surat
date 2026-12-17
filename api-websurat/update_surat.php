<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['id']) && isset($data['status'])) {
    $id     = mysqli_real_escape_string($conn, $data['id']);
    $status = mysqli_real_escape_string($conn, $data['status']);

    $query = "UPDATE surat SET status_pengajuan = '$status' WHERE id = '$id'";
    if (mysqli_query($conn, $query)) {
        echo json_encode(["success" => true, "message" => "Status surat berhasil diperbarui."]);
    } else {
        echo json_encode(["success" => false, "message" => "Gagal memperbarui status."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Parameter tidak lengkap."]);
}
?>