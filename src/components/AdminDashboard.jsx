import React, { useEffect, useState } from 'react';

export default function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('surat'); // 'surat' atau 'mahasiswa'
  const [daftarSurat, setDaftarSurat] = useState([]);
  const [daftarMahasiswa, setDaftarMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);

  // Ambil data surat
  const fetchSurat = async () => {
    try {
      const response = await fetch('http://localhost/api-websurat/get_surat.php');
      const result = await response.json();
      if (result.success) {
        setDaftarSurat(result.data);
      }
    } catch (error) {
      console.error("Gagal memuat data surat:", error);
    } finally {
      setLoading(false);
    }
  };

  // Ambil data akun mahasiswa (opsional/simulasi endpoint)
  const fetchMahasiswa = async () => {
    try {
      const response = await fetch('http://localhost/api-websurat/get_users.php');
      const result = await response.json();
      if (result.success) {
        setDaftarMahasiswa(result.data);
      }
    } catch (error) {
      console.error("Gagal memuat data mahasiswa:", error);
    }
  };

  useEffect(() => {
    fetchSurat();
    fetchMahasiswa();
  }, []);

  const handleUpdateStatusSurat = async (id, statusBuku) => {
    try {
      const response = await fetch('http://localhost/api-websurat/update_surat.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: statusBuku })
      });
      const result = await response.json();
      if (result.success) {
        fetchSurat();
      } else {
        alert("Gagal memperbarui status: " + result.message);
      }
    } catch (error) {
      console.error("Terjadi kesalahan:", error);
    }
  };

  const handleLogoutClick = () => {
    if (typeof onLogout === 'function') {
      onLogout();
    } else {
      localStorage.clear();
      window.location.href = '/';
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f4f6f8', padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Header Dashboard & Tombol Keluar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
          <div>
            <h2 style={{ margin: '0 0 5px 0', color: '#333' }}>Dashboard Admin - Persuratan UINAM</h2>
            <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Kelola pengajuan surat dan verifikasi akun mahasiswa</p>
          </div>
          <button 
            onClick={handleLogoutClick}
            style={{ backgroundColor: '#d9534f', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
            Keluar (Logout)
          </button>
        </div>

        {/* Navigasi Tab (Pilihan Menu) */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={() => setActiveTab('surat')}
            style={{ 
              padding: '10px 20px', 
              backgroundColor: activeTab === 'surat' ? '#007bff' : '#fff', 
              color: activeTab === 'surat' ? '#fff' : '#333', 
              border: '1px solid #ccc', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontWeight: 'bold' 
            }}>
            Kelola Pengajuan Surat
          </button>
          <button 
            onClick={() => setActiveTab('mahasiswa')}
            style={{ 
              padding: '10px 20px', 
              backgroundColor: activeTab === 'mahasiswa' ? '#007bff' : '#fff', 
              color: activeTab === 'mahasiswa' ? '#fff' : '#333', 
              border: '1px solid #ccc', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontWeight: 'bold' 
            }}>
            Kelola Akun Mahasiswa
          </button>
        </div>

        {/* Konten Berdasarkan Tab yang Dipilih */}
        {activeTab === 'surat' ? (
          /* TAB SURAT */
          loading ? (
            <p style={{ color: '#666' }}>Memuat data pengajuan surat...</p>
          ) : (
            <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
              <div style={{ padding: '15px 20px', borderBottom: '1px solid #eee', fontWeight: 'bold', color: '#444' }}>Daftar Pengajuan Surat Masuk</div>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ backgroundColor: '#e9ecef', color: '#495057', fontSize: '13px' }}>
                    <th style={{ padding: '12px' }}>NIM</th>
                    <th style={{ padding: '12px' }}>Nama</th>
                    <th style={{ padding: '12px' }}>Jenis Surat</th>
                    <th style={{ padding: '12px' }}>Keperluan</th>
                    <th style={{ padding: '12px' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'center' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {daftarSurat.length > 0 ? (
                    daftarSurat.map((surat) => {
                      const currentStatus = surat.status || 'Pending';
                      const isProcessed = currentStatus === 'Disetujui' || currentStatus === 'Ditolak';

                      return (
                        <tr key={surat.id} style={{ borderTop: '1px solid #dee2e6' }}>
                          <td style={{ padding: '12px', fontWeight: 'bold' }}>{surat.nim}</td>
                          <td style={{ padding: '12px' }}>{surat.nama}</td>
                          <td style={{ padding: '12px' }}>{surat.jenis_surat}</td>
                          <td style={{ padding: '12px', color: '#555', fontSize: '14px' }}>{surat.keperluan}</td>
                          <td style={{ padding: '12px' }}>
                            <span style={{ 
                              padding: '4px 8px', 
                              borderRadius: '4px', 
                              fontSize: '12px', 
                              fontWeight: 'bold',
                              backgroundColor: currentStatus === 'Disetujui' ? '#d4edda' : currentStatus === 'Ditolak' ? '#f8d7da' : '#fff3cd',
                              color: currentStatus === 'Disetujui' ? '#155724' : currentStatus === 'Ditolak' ? '#721c24' : '#856404'
                            }}>
                              {currentStatus}
                            </span>
                          </td>
                          <td style={{ padding: '12px', textAlign: 'center' }}>
                            {!isProcessed ? (
                              <>
                                <button 
                                  onClick={() => handleUpdateStatusSurat(surat.id, 'Disetujui')}
                                  style={{ backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px', fontSize: '12px' }}>
                                  Terima
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatusSurat(surat.id, 'Ditolak')}
                                  style={{ backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                                  Tolak
                                </button>
                              </>
                            ) : (
                              <span style={{ color: '#888', fontSize: '13px', fontStyle: 'italic' }}>Selesai Diproses</span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ padding: '30px', textAlign: 'center', color: '#888' }}>
                        Belum ada pengajuan surat yang masuk dari mahasiswa. (Pastikan tabel `surat` di database sudah terisi data uji).
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )
        ) : (
          /* TAB MAHASISWA / AKUN AKTIF */
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <div style={{ padding: '15px 20px', borderBottom: '1px solid #eee', fontWeight: 'bold', color: '#444' }}>Daftar Akun Mahasiswa & Verifikasi Pendaftaran</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#e9ecef', color: '#495057', fontSize: '13px' }}>
                  <th style={{ padding: '12px' }}>NIM</th>
                  <th style={{ padding: '12px' }}>Nama Mahasiswa</th>
                  <th style={{ padding: '12px' }}>Status Akun</th>
                  <th style={{ padding: '12px', textAlign: 'center' }}>Aksi Verifikasi</th>
                </tr>
              </thead>
              <tbody>
                {daftarMahasiswa.length > 0 ? (
                  daftarMahasiswa.map((mhs) => (
                    <tr key={mhs.id} style={{ borderTop: '1px solid #dee2e6' }}>
                      <td style={{ padding: '12px', fontWeight: 'bold' }}>{mhs.nim}</td>
                      <td style={{ padding: '12px' }}>{mhs.nama}</td>
                      <td style={{ padding: '12px' }}>
                        <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', backgroundColor: '#d4edda', color: '#155724', fontWeight: 'bold' }}>
                          Aktif
                        </span>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span style={{ color: '#666', fontSize: '13px' }}>Terverifikasi</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#888' }}>
                      Belum ada data akun mahasiswa di tabel `users`.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}