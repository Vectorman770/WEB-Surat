import React, { useState } from 'react';
import '../index.css';
import '../auth.css';

export default function Register({ switchToLogin }) {
  const [nim, setNim] = useState('');
  const [nama, setNama] = useState('');
  const [prodi, setProdi] = useState('Teknik Informatika');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost/api-websurat/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nim, nama, prodi, email, password })
      });
      const data = await response.json();

      if (data.success) {
        setSuccess('Registrasi berhasil! Silakan masuk.');
        setTimeout(() => {
          switchToLogin();
        }, 1500);
      } else {
        setError(data.message || 'Registrasi gagal');
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi ke server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      {/* Lingkaran Logo UINAM di Atas Kotak */}
      <div className="logo-circle-container">
        <img 
          src="src/assets/logo-uinam.png" 
          alt="Logo UINAM" 
        />
      </div>

      {/* Kotak Putih Utama */}
      <div className="auth-card-box">
        <div className="auth-header-title">Buat Akun Baru</div>
        <div className="auth-header-subtitle">Registrasi Mandiri Mahasiswa UINAM</div>

        {error && <div className="error-alert">{error}</div>}
        {success && <div style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '10px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px', textAlign: 'center' }}>{success}</div>}

        <form onSubmit={handleRegister}>
          <div className="auth-field">
            <label>NIM / Username</label>
            <input 
              type="text" 
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              required
              placeholder="Masukkan NIM kamu"
            />
          </div>

          <div className="auth-field">
            <label>Nama Lengkap</label>
            <input 
              type="text" 
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
              placeholder="Masukkan nama lengkap"
            />
          </div>

          <div className="auth-field">
            <label>Program Studi</label>
            <input 
              type="text" 
              value={prodi}
              onChange={(e) => setProdi(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="email@domain.com"
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••••••"
            />
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? 'Memproses...' : 'Daftar Sekarang'}
          </button>
        </form>

        <div className="auth-bottom-footer">
          Sudah punya akun?{' '}
          <button onClick={switchToLogin}>Masuk di sini</button>
        </div>
      </div>

      <div className="page-footer-text">
        Copyright © 2026 — Tim Akademik UIN Alauddin Makassar
      </div>
    </div>
  );
}