import React, { useState, useRef } from 'react';
import SuratDetail from './SuratDetail';
import FormPengajuan from './FormPengajuan';

export default function Dashboard({ user, onLogout }) {
  const [viewState, setViewState] = useState('main'); // 'main', 'detail', 'form'
  const [selectedSurat, setSelectedSurat] = useState(null);
  const [submitStatus, setSubmitStatus] = useState('');
  const topRef = useRef(null); // Referensi untuk posisi atas halaman

  // State untuk menyimpan input formulir pengajuan surat
  const [formData, setFormData] = useState({
    jenisKelamin: user?.jenis_kelamin || 'Laki-laki',
    ttl: user?.ttl || 'Makassar / 02 Agustus 2007',
    fakultasJurusan: 'SAINS DAN TEKNOLOGI / TEKNIK INFORMATIKA',
    semester: '3 (Tiga)',
    alamat: '',
    noTelepon: '',
    ipk: '',
    keperluan: '',
    tanggalPermohonan: new Date().toISOString().split('T')[0],
    lampiran: null
  });

  const daftarSurat = [
    "Surat Rekomendasi Fakultas",
    "Surat Keterangan Lulus",
    "Surat Keterangan Tidak Menerima Beasiswa",
    "Surat Berkelakuan Baik",
    "Surat Keterangan Masih Kuliah",
    "Surat Keterangan Cuti Akademik",
    "Surat Aktif Kembali Pasca Cuti",
    "Surat Keterangan Alumni",
    "Surat Keterangan dalam Proses Penelitian untuk Penyelesaian Skripsi",
    "Surat Aktif Kuliah Untuk Tunjangan Anak Pegawai",
    "Surat Observasi",
    "Surat Keterangan Kehilangan SPP"
  ];

  const handleSelectSurat = (surat) => {
    setSelectedSurat(surat);
    setViewState('detail');
    setSubmitStatus('');
  };

  const handleBackToMain = () => {
    setSelectedSurat(null);
    setViewState('main');
    setSubmitStatus('');
  };

  const handleProceedToForm = () => {
    setViewState('form');
    setSubmitStatus('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Format file harus PDF!');
        e.target.value = null;
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran file maksimal 2MB!');
        e.target.value = null;
        return;
      }
      setFormData((prev) => ({ ...prev, lampiran: file }));
    }
  };

const handleSubmitForm = async (e) => {
    e.preventDefault();

    // Cek berbagai kemungkinan penyimpanan data login di localStorage atau props
    const storedUser = JSON.parse(localStorage.getItem('user_surat')) || 
                       JSON.parse(localStorage.getItem('user')) || 
                       user;
                       
    // surat.user_id di database berisi NIM (foreign key ke users.nim)
    const userId = storedUser ? storedUser.nim : null;
    
    console.log("Data user yang terbaca:", storedUser); // Untuk dicek di Console F12

    if (!userId) {
      alert("Sesi pengguna tidak ditemukan. Silakan login ulang.");
      return;
    }

    try {
      const response = await fetch('http://localhost/api-websurat/ajukan_surat.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: userId,
          jenis_surat: selectedSurat,
          keperluan: formData.keperluan
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus(`Permohonan "${selectedSurat}" berhasil disiapkan! Data siap dikirim ke Admin Fakultas.`);
        setFormData((prev) => ({ ...prev, keperluan: '' })); 

        if (topRef.current) {
          topRef.current.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        alert("Gagal mengajukan surat: " + result.message);
      }
    } catch (error) {
      console.error("Kesalahan koneksi:", error);
      alert("Gagal terhubung ke server backend PHP.");
    }
  };

  return (
    <div ref={topRef} style={styles.dashboardContainer}>
      
      {/* NAVBAR / BREADCRUMB */}
      <nav style={styles.navbar}>
        <div style={styles.navContent}>
          <div style={styles.breadcrumb}>
            <span onClick={handleBackToMain} style={styles.breadcrumbLink}>
              Halaman Utama
            </span>
            {selectedSurat && (
              <>
                <span style={styles.breadcrumbSeparator}>/</span>
                <span 
                  style={viewState === 'form' ? styles.breadcrumbLink : styles.breadcrumbActive} 
                  onClick={() => setViewState('detail')}
                >
                  {selectedSurat}
                </span>
              </>
            )}
            {viewState === 'form' && (
              <>
                <span style={styles.breadcrumbSeparator}>/</span>
                <span style={styles.breadcrumbActive}>Ajukan Surat</span>
              </>
            )}
          </div>

          <button onClick={onLogout} style={styles.logoutBtn}>
            Keluar
          </button>
        </div>
      </nav>

      {/* KONTEN UTAMA */}
      <main style={styles.mainContent}>
        
        {/* TAMPILAN 1: MENU UTAMA */}
        {viewState === 'main' && (
          <>
            <div style={styles.welcomeBanner}>
              <h1 style={styles.welcomeTitle}>
                Selamat Datang, {user?.nama || 'MAHASISWA'} !
              </h1>
              <p style={styles.welcomeTextPrimary}>
                Ini Adalah Halaman awal aplikasi Layanan Mandiri Persuratan Akademik Universitas Islam Negeri Alauddin Makassar
              </p>
              <p style={styles.welcomeTextSecondary}>
                Aplikasi ini memudahkan Mahasiswa dalam melakukan Pengurusan Layanan Akademik tanpa harus melakukan tatap muka langsung dengan tim akademik, Anda cukup melampirkan beberapa berkas yang diperlukan yang sudah di pindai, Lalu Tim Akademik akan melakukan validasi terhadap berkas anda. Bila berkas Anda diterima, maka anda akan diberikan tembusan untuk menuju ke bagian pustipad untuk pengurusan lebih lanjut.
              </p>
            </div>

            <div>
              <h3 style={styles.sectionTitle}>
                Silahkan Pilih layanan yang ada di bawah berikut :
              </h3>
              
              <div style={styles.gridContainer}>
                {daftarSurat.map((surat, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectSurat(surat)}
                    style={styles.suratCard}
                    className="surat-card-hover"
                  >
                    <span style={styles.suratCardText}>{surat}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* TAMPILAN 2: HALAMAN DETAIL & TOMBOL BUAT SURAT */}
        {viewState === 'detail' && (
          <SuratDetail 
            selectedSurat={selectedSurat} 
            onBack={handleBackToMain} 
            onProceedToForm={handleProceedToForm} 
            styles={styles} 
          />
        )}

        {/* TAMPILAN 3: FORMULIR PENGAJUAN SURAT (2 KOLOM) */}
        {viewState === 'form' && (
          <FormPengajuan 
            selectedSurat={selectedSurat}
            user={user}
            formData={formData}
            handleInputChange={handleInputChange}
            handleFileChange={handleFileChange}
            handleSubmitForm={handleSubmitForm}
            submitStatus={submitStatus}
            styles={styles}
          />
        )}

      </main>

      {/* FOOTER */}
      <footer style={styles.footer}>
        Copyright © 2026 — Tim Akademik UIN Alauddin Makassar
      </footer>
    </div>
  );
}

// Efek animasi hover melayang pada tombol surat
const cssAnimations = `
  .surat-card-hover {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .surat-card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 90, 179, 0.3);
    background-color: #004494 !important;
  }
`;

if (typeof document !== 'undefined') {
  let styleSheet = document.getElementById('dashboard-custom-animations');
  if (!styleSheet) {
    styleSheet = document.createElement('style');
    styleSheet.id = 'dashboard-custom-animations';
    styleSheet.innerText = cssAnimations;
    document.head.appendChild(styleSheet);
  }
}

// Styling CSS Murni
const styles = {
  dashboardContainer: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: 'Arial, sans-serif',
    color: '#334155',
  },
  navbar: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '0 20px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  navContent: {
    maxWidth: '1140px',
    margin: '0 auto',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
  },
  breadcrumbLink: {
    color: '#2563eb',
    cursor: 'pointer',
    fontWeight: '500',
  },
  breadcrumbSeparator: {
    color: '#94a3b8',
  },
  breadcrumbActive: {
    color: '#64748b',
    fontWeight: '500',
  },
  logoutBtn: {
    backgroundColor: '#dc2626',
    color: '#ffffff',
    border: 'none',
    padding: '7px 14px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  mainContent: {
    maxWidth: '1140px',
    margin: '0 auto',
    padding: '30px 20px',
  },
  welcomeBanner: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
    marginBottom: '30px',
    border: '1px solid #e2e8f0',
  },
  welcomeTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '10px',
    textTransform: 'uppercase',
  },
  welcomeTextPrimary: {
    fontSize: '15px',
    color: '#334155',
    lineHeight: '1.5',
    marginBottom: '10px',
  },
  welcomeTextSecondary: {
    fontSize: '13px',
    color: '#64748b',
    lineHeight: '1.6',
  },
  sectionTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: '15px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '16px',
  },
  suratCard: {
    backgroundColor: '#0056b3',
    color: '#ffffff',
    padding: '22px 20px',
    borderRadius: '10px',
    border: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    minHeight: '90px',
    boxShadow: '0 2px 6px rgba(0,90,179,0.15)',
  },
  suratCardText: {
    fontSize: '14px',
    fontWeight: '600',
    lineHeight: '1.4',
  },
  catatanBox: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    padding: '20px',
  },
  actionBtn: {
    backgroundColor: '#0056b3',
    color: '#ffffff',
    border: 'none',
    padding: '12px 28px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,90,179,0.3)',
  },
  formContainer: {
    backgroundColor: 'transparent',
    padding: '10px 0',
  },
  formMainTitle: {
    fontSize: '28px',
    fontWeight: '400',
    color: '#475569',
    marginBottom: '6px',
  },
  formSubtitle: {
    fontSize: '14px',
    color: '#64748b',
    margin: 0,
  },
  twoColumnGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '30px',
    alignItems: 'start',
  },
  column: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: 'bold',
    color: '#64748b',
  },
  inputReadOnly: {
    backgroundColor: '#e2e8f0',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#475569',
    outline: 'none',
  },
  inputEditable: {
    backgroundColor: '#ffffff',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#1e293b',
    outline: 'none',
  },
  textareaEditable: {
    backgroundColor: '#ffffff',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    padding: '10px 12px',
    fontSize: '14px',
    color: '#1e293b',
    fontFamily: 'Arial, sans-serif',
    resize: 'vertical',
    outline: 'none',
  },
  fileInputWrapper: {
    backgroundColor: '#ffffff',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    padding: '8px 12px',
  },
  fileInput: {
    fontSize: '13px',
    color: '#475569',
    width: '100%',
  },
  submitBtn: {
    width: '100%',
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 2px 6px rgba(59, 130, 246, 0.3)',
  },
  successAlert: {
    backgroundColor: '#d1fae5',
    border: '1px solid #a7f3d0',
    color: '#065f46',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    marginBottom: '20px',
    fontWeight: '500',
  },
  footer: {
    textAlign: 'center',
    padding: '30px 0',
    fontSize: '12px',
    color: '#94a3b8',
    borderTop: '1px solid #e2e8f0',
    marginTop: '40px',
  },
};