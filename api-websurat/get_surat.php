<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

mysqli_report(MYSQLI_REPORT_OFF);
include 'koneksi.php';

// surat.user_id berisi NIM, jadi JOIN ke users.nim (bukan users.id)
$query = "SELECT surat.id, users.nim, users.nama, surat.jenis_surat, surat.keperluan,
                 surat.status_pengajuan AS status, surat.tanggal_pengajuan
          FROM surat
          JOIN users ON surat.user_id = users.nim
          ORDER BY surat.id DESC";

$result = mysqli_query($conn, $query);

$surat = [];
if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $surat[] = $row;
    }
}

echo json_encode([
    "success" => true,
    "data" => $surat
]);
?>