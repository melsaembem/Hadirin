import React from 'react';
import { motion } from 'motion/react';
import { UserCheck, Shield, Clock, BarChart3, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all"
  >
    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
      <Icon className="w-7 h-7 text-blue-600" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </motion.div>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <UserCheck className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
            Hadirin
          </span>
        </div>
        <Link 
          to="/login" 
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2 group"
        >
          Masuk ke Aplikasi
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Sistem Absensi Digital Terpercaya
          </div>
          <h1 className="text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
            Kelola Kehadiran <br />
            <span className="text-blue-600">Lebih Cerdas.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-xl">
            Hadirin adalah platform absensi digital yang dirancang untuk memudahkan sekolah dalam memantau kehadiran guru dan siswa secara real-time dan akurat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/login" 
              className="px-8 py-4 bg-blue-600 text-white text-lg font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 group"
            >
              Mulai Sekarang
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="px-8 py-4 bg-white text-slate-700 text-lg font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
              Pelajari Fitur
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-blue-600 to-sky-400 rounded-[3rem] blur-2xl opacity-10 animate-pulse"></div>
          <div className="relative bg-slate-900 rounded-[3rem] p-4 shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
             <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-[2.5rem] p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="w-32 h-4 bg-slate-700 rounded-full"></div>
                    <div className="w-20 h-4 bg-slate-800 rounded-full"></div>
                  </div>
                  <div className="w-12 h-12 bg-blue-500 rounded-2xl"></div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-32 bg-slate-800 rounded-3xl"></div>
                  <div className="h-32 bg-blue-600 rounded-3xl"></div>
                  <div className="h-32 bg-slate-800 rounded-3xl"></div>
                </div>
                <div className="space-y-4">
                  <div className="w-full h-4 bg-slate-800 rounded-full"></div>
                  <div className="w-2/3 h-4 bg-slate-800 rounded-full"></div>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Mengapa Memilih Hadirin?</h2>
            <p className="text-lg text-slate-600">
              Kami menghadirkan solusi modern untuk menggantikan sistem absensi konvensional yang memakan waktu dan rentan kesalahan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Clock}
              title="Real-Time Tracking"
              description="Pantau kehadiran guru dan siswa secara langsung dari dashboard Anda kapan saja dan di mana saja."
            />
            <FeatureCard 
              icon={Shield}
              title="Keamanan Data"
              description="Data absensi tersimpan dengan aman di cloud menggunakan enkripsi standar industri."
            />
            <FeatureCard 
              icon={BarChart3}
              title="Rekap Otomatis"
              description="Dapatkan laporan rekapitulasi absensi harian, mingguan, atau bulanan hanya dengan satu klik."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <UserCheck className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900">Hadirin</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 Hadirin Digital Attendance System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
