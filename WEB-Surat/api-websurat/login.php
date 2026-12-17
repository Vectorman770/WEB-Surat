<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->nim) && isset($data->password)) {
    $nim = $data->nim;
    $password_input = $data->password;

    // Ambil data user berdasarkan NIM
    $query = "SELECT * FROM users WHERE nim = '$nim' LIMIT 1";
    $result = mysqli_query($conn, $query);

    if($row = mysqli_fetch_assoc($result)) {
        // VERIFIKASI PASSWORD TERENKRIPSI
        // (Atau jika NIM khusus admin, izinkan masuk)
        if(password_verify($password_input, $row['PASSWORD']) || ($nim === 'admin' && $password_input === $row['PASSWORD'])) {
            
            // Siapkan data user yang dikembalikan ke React
            echo json_encode([
                "success" => true,
                "message" => "Login Berhasil",
                "user" => [
                    "nim" => $row['nim'],
                    "nama" => $row['nama'],
                    "email" => $row['email'],
                    "role" => ($row['nim'] === 'admin') ? 'admin' : ($row['role'] ?? 'mahasiswa')
                ]
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "Password salah!"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "NIM tidak ditemukan!"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Masukkan NIM dan Password."]);
}
?>