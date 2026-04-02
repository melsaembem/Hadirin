import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import AbsensiGuru from './pages/AbsensiGuru';
import AbsensiSiswa from './pages/AbsensiSiswa';
import DataSiswa from './pages/DataSiswa';
import RekapSiswa from './pages/RekapSiswa';
import RekapGuru from './pages/RekapGuru';
import Layout from './components/Layout';
import { User } from './types';

function ProtectedRoute({ children }: { children: any }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize Mock Data if empty
    if (!localStorage.getItem('hadirin_students')) {
      const initialStudents = [
        { id: '1', name: 'Budi Santoso', nisn: '0012345678', class: 'XII IPA 1' },
        { id: '2', name: 'Siti Aminah', nisn: '0012345679', class: 'XII IPA 1' },
        { id: '3', name: 'Andi Wijaya', nisn: '0012345680', class: 'XII IPA 2' },
        { id: '4', name: 'Dewi Lestari', nisn: '0012345681', class: 'XII IPA 2' },
      ];
      localStorage.setItem('hadirin_students', JSON.stringify(initialStudents));
    }

    const savedUser = localStorage.getItem('hadirin_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;

  return <Layout role={user.role}>{children}</Layout>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/app" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/app/absensi-guru" element={<ProtectedRoute><AbsensiGuru /></ProtectedRoute>} />
        <Route path="/app/absensi-siswa" element={<ProtectedRoute><AbsensiSiswa /></ProtectedRoute>} />
        <Route path="/app/rekap-guru" element={<ProtectedRoute><RekapGuru /></ProtectedRoute>} />
        <Route path="/app/rekap-siswa" element={<ProtectedRoute><RekapSiswa /></ProtectedRoute>} />
        <Route path="/app/data-siswa" element={<ProtectedRoute><DataSiswa /></ProtectedRoute>} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
