import React from 'react';
import './auth.css'; // Kita bisa gunakan styling dasar yang sama atau buat file khusus

export default function Dashboard({ user, onLogout }) {
    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f4f6f9', padding: '24px' }}>
            {/* Header / Navbar Sederhana */}
            <div style={{ 
                maxWidth: '900px', 
                margin: '0 auto 24px auto', 
                background: '#ffffff', 
                padding: '16px 24px', 
                borderRadius: '8px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
                <div>
                    <h3 style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '2px' }}>Portal Persuratan UINAM</h3>
                    <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Selamat datang, Mahasiswa</p>
                </div>
                <button 
                    onClick={onLogout}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#dc2626',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.85rem'
                    }}
                >
                    Keluar (Logout)
                </button>
            </div>

            {/* Konten Utama Dashboard */}
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                <div style={{ 
                    background: '#ffffff', 
                    padding: '32px', 
                    borderRadius: '8px', 
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                    marginBottom: '20px'
                }}>
                    <h2 style={{ color: '#1e293b', fontSize: '1.3rem', marginBottom: '8px' }}>Dashboard Layanan Mandiri</h2>
                    <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: '1.5' }}>
                        Silakan gunakan portal ini untuk mengajukan berbagai keperluan surat akademik secara mandiri. 
                        Pastikan data diri dan keperluan surat diisi dengan benar sebelum dikirimkan.
                    </p>

                    <div style={{ marginTop: '24px' }}>
                        <button 
                            style={{
                                padding: '12px 20px',
                                backgroundColor: '#0284c7',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '6px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                            onClick={() => alert('Fitur form pengajuan surat akan kita buat setelah ini!')}
                        >
                            + Buat Pengajuan Surat Baru
                        </button>
                    </div>
                </div>

                {/* Tabel Riwayat Pengajuan Sementara */}
                <div style={{ 
                    background: '#ffffff', 
                    padding: '24px', 
                    borderRadius: '8px', 
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
                }}>
                    <h3 style={{ color: '#1e293b', fontSize: '1.1rem', marginBottom: '16px' }}>Riwayat Pengajuan Surat Anda</h3>
                    <p style={{ color: '#64748b', fontSize: '0.88rem' }}>Belum ada riwayat pengajuan surat yang tercatat.</p>
                </div>
            </div>
        </div>
    );
}