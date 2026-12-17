import React, { useState } from 'react';
import '../index.css';

export default function Login({ onLoginSuccess, switchToRegister }) {
  const [nim, setNim] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost/api-websurat/login.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nim, password })
      });
      const data = await response.json();

      if (data.success) {
        onLoginSuccess(data.user);
      } else {
        setError(data.message || 'Login gagal');
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi ke server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      {/* Lingkaran Logo Persis Seperti Gambar */}
      <div className="logo-circle-container">
        <img 
          src="src/assets/logo-uinam.png" 
          alt="Logo UINAM" 
        />
      </div>

      {/* Kotak Card Putih */}
      <div className="auth-card-box">
        <div className="auth-header-title">Halaman Masuk</div>
        <div className="auth-header-subtitle">Layanan Mandiri Persuratan UIN Alauddin Makassar</div>

        {error && <div className="error-alert">{error}</div>}

        <form onSubmit={handleLogin}>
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
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>

        <div className="auth-bottom-footer">
          Belum memiliki akun?{' '}
          <button onClick={switchToRegister}>Buat Akun</button>
        </div>
      </div>

      <div className="page-footer-text">
        Copyright © 2026 — Tim Akademik UIN Alauddin Makassar
      </div>
    </div>
  );
}