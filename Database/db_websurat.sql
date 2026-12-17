-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 17 Des 2026 pada 14.34
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_websurat`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `surat`
--

CREATE TABLE `surat` (
  `id` int(11) NOT NULL,
  `user_id` varchar(20) NOT NULL,
  `jenis_surat` varchar(100) NOT NULL,
  `keperluan` text NOT NULL,
  `status_pengajuan` varchar(50) DEFAULT 'Diproses',
  `tanggal_pengajuan` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `surat`
--

INSERT INTO `surat` (`id`, `user_id`, `jenis_surat`, `keperluan`, `status_pengajuan`, `tanggal_pengajuan`) VALUES
(14, '60200125025', 'Surat Keterangan Lulus', 'wkwkwkwkwk', 'Ditolak', '2026-11-25 11:07:13'),
(15, '60200125025', 'Surat Rekomendasi Fakultas', 'blablabla', 'Disetujui', '2026-11-25 11:34:56'),
(16, '60200125025', 'Surat Keterangan Lulus', 'blanvlsabvlbdsa', 'Ditolak', '2026-11-26 04:25:13'),
(17, '60200125025', 'Surat Keterangan Lulus', 'JSVGDSICSAOICWD', 'Disetujui', '2026-12-02 03:26:40');

-- --------------------------------------------------------

--
-- Struktur dari tabel `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `nim` varchar(20) NOT NULL,
  `nama` varchar(100) NOT NULL,
  `prodi` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `PASSWORD` varchar(255) NOT NULL,
  `role` enum('mahasiswa','admin') DEFAULT 'mahasiswa',
  `status_akun` enum('pending','aktif') DEFAULT 'aktif',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `users`
--

INSERT INTO `users` (`id`, `nim`, `nama`, `prodi`, `email`, `PASSWORD`, `role`, `status_akun`, `created_at`) VALUES
(7, 'admin', 'Muhammad Zulfiqar', 'Teknik Informatika', 'muh.zulfikar.v@gmail.com', '$2y$10$GKCD3O4c9fFTC4ADLDUbdeQ/wQlvNBi7f3aHTN9MAvPeWlJaof8yO', 'admin', '', '2026-11-24 16:29:04'),
(8, '60200125025', 'Muhammad Zulfiqar', 'Teknik Informatika', 'muhnurdin2527@gmail.com', '$2y$10$sbHId98LBa121ThbZHuIpOvR1lxTITgCF6pOv41xh8grLOW1d7Ayu', 'mahasiswa', 'pending', '2026-11-24 16:31:46'),
(9, '60200125030', 'Alfina', 'Teknik Informatika', 'test@gmail.com', '$2y$10$0loOCCOrOBSVruvBj1NXjeO8KAWbmjS5Zb67XNdG35Kfijm1yc16y', 'mahasiswa', 'pending', '2026-11-26 04:28:49');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `surat`
--
ALTER TABLE `surat`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_surat_nim` (`user_id`);

--
-- Indeks untuk tabel `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nim` (`nim`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `surat`
--
ALTER TABLE `surat`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT untuk tabel `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `surat`
--
ALTER TABLE `surat`
  ADD CONSTRAINT `fk_surat_nim` FOREIGN KEY (`user_id`) REFERENCES `users` (`nim`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
