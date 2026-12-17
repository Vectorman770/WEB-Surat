import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  // Status untuk mengecek apakah user sudah login
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [currentView, setCurrentView] = useState('login'); // 'login' atau 'register'

  // Cek sesi saat aplikasi pertama kali dibuka
  useEffect(() => {
    const savedUser = localStorage.getItem('user_surat');
    if (savedUser) {
      setUserData(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  // Fungsi saat berhasil login
  const handleLoginSuccess = (user) => {
    setUserData(user);
    setIsLoggedIn(true);
    localStorage.setItem('user_surat', JSON.stringify(user));
  };

// Fungsi untuk logout / keluar akun
  const handleLogout = () => {
    setUserData(null);
    setIsLoggedIn(false);
    localStorage.removeItem('user_surat');
    localStorage.clear(); // Bersihkan semua sisa localStorage agar benar-benar kosong
    setCurrentView('login');
    window.location.reload(); // Memuat ulang halaman dari awal secara bersih
  };

  // Jika sudah login, tampilkan halaman Dashboard baru
  if (isLoggedIn) {
    return userData.role === 'admin' || userData.nim === 'admin' ? (
      <AdminDashboard user={userData} onLogout={handleLogout} />
    ) : (
      <Dashboard user={userData} onLogout={handleLogout} />
    );
  }

  // Jika belum login, tampilkan halaman Login atau Register
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      {currentView === 'login' ? (
        <Login 
          onLoginSuccess={handleLoginSuccess} 
          switchToRegister={() => setCurrentView('register')} 
        />
      ) : (
        <Register 
          switchToLogin={() => setCurrentView('login')} 
        />
      )}
    </div>
  );
}