<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->nim) && isset($data->password)) {
    $nim = $data->nim;
    $nama = $data->nama ?? '';
    $prodi = $data->prodi ?? 'Teknik Informatika';
    $email = $data->email ?? $nim . '@uin-alauddin.ac.id';
    
    // Enkripsi password agar aman
    $password_hashed = password_hash($data->password, PASSWORD_DEFAULT);
    
    // === SIMPAN DI SINI (Sebelum perintah INSERT ke database) ===
    $status_akun = ($nim === 'admin') ? 'Terverifikasi' : 'Pending';
    $role = ($nim === 'admin') ? 'admin' : 'mahasiswa';

    // Masukkan variabel $status_akun dan $role ke dalam query SQL
    $query = "INSERT INTO users (nim, nama, prodi, email, PASSWORD, role, status_akun) 
              VALUES ('$nim', '$nama', '$prodi', '$email', '$password_hashed', '$role', '$status_akun')";
    
    if(mysqli_query($conn, $query)) {
        echo json_encode(["success" => true, "message" => "Registrasi berhasil!"]);
    } else {
        echo json_encode(["success" => false, "message" => "Gagal mendaftar: " . mysqli_error($conn)]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Data tidak lengkap."]);
}
?>