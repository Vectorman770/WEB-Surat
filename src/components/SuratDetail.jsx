import React from 'react';

export default function SuratDetail({ selectedSurat, onBack, onProceedToForm, styles }) {
  return (
    <div style={styles.welcomeBanner}>
      <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#1e293b', marginBottom: '10px' }}>
        Pengurusan {selectedSurat}
      </h2>
      <p style={{ fontSize: '14px', color: '#475569', marginBottom: '20px', lineHeight: '1.6' }}>
        Berikut ini adalah bahan/link untuk proses pengajuan surat {selectedSurat} Fakultas Sains & Teknologi UINAM.
      </p>

      <div style={styles.catatanBox}>
        <strong style={{ display: 'block', marginBottom: '8px', color: '#1e293b' }}>Catatan:</strong>
        <ol style={{ paddingLeft: '20px', margin: 0, fontSize: '13px', color: '#475569', lineHeight: '1.7' }}>
          <li>Unggah/Upload dokumen pelengkap pada form, sesuai yang dipersyaratkan yaitu: a) Bukti Pembayaran SPP terakhir; b) Transkip Nilai Sementara.</li>
          <li>Apabila dokumen yang diunggah/Upload tidak sesuai maka surat tidak akan diproses.</li>
          <li>Setelah mengisi/menginput data pada formulir, selanjutnya mahasiswa dapat mengecek terbitnya Surat pada E-Mail (Kesalahan pengiriman data E-Mail dapat berakibat tidak terbitkannya surat) atau pada loket di Bagian Akademik Fak. Sains & Teknologi UINAM.</li>
        </ol>
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <button onClick={onProceedToForm} style={styles.actionBtn}>
          Buat {selectedSurat}
        </button>
      </div>
    </div>
  );
}