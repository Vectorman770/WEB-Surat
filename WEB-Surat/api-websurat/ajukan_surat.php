<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Error database ditangkap try/catch dan dikirim sebagai JSON
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

include 'koneksi.php';

try {
    // Terima JSON maupun FormData
    $data = json_decode(file_get_contents("php://input"), true);
    if (!$data) {
        $data = $_POST;
    }

    // surat.user_id berisi NIM (varchar), terhubung ke users.nim lewat foreign key
    $nim         = trim($data['user_id'] ?? '');
    $jenis_surat = trim($data['jenis_surat'] ?? '');
    $keperluan   = trim($data['keperluan'] ?? '');

    if ($nim === '' || $jenis_surat === '' || $keperluan === '') {
        echo json_encode(["success" => false, "message" => "Data pengajuan tidak lengkap."]);
        exit();
    }

    // Pastikan NIM terdaftar (supaya pesan errornya jelas, bukan error foreign key)
    $cek = $conn->prepare("SELECT nim FROM users WHERE nim = ? LIMIT 1");
    $cek->bind_param("s", $nim);
    $cek->execute();
    if ($cek->get_result()->num_rows === 0) {
        echo json_encode(["success" => false, "message" => "NIM $nim tidak terdaftar di tabel users."]);
        exit();
    }
    $cek->close();

    $status = 'Diproses';
    $stmt = $conn->prepare(
        "INSERT INTO surat (user_id, jenis_surat, keperluan, status_pengajuan)
         VALUES (?, ?, ?, ?)"
    );
    $stmt->bind_param("ssss", $nim, $jenis_surat, $keperluan, $status);
    $stmt->execute();

    echo json_encode(["success" => true, "message" => "Permohonan surat berhasil diajukan."]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Error server: " . $e->getMessage()]);
}
?>