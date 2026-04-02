import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, UserCheck, Clock, AlertCircle, TrendingUp, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Student, Attendance } from '../types';
import { cn } from '../lib/utils';

const StatCard = ({ label, value, subValue, icon: Icon, color, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
  >
    <div className="flex justify-between items-start mb-6">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", color)}>
        <Icon className="w-7 h-7" />
      </div>
      <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold">
        <TrendingUp className="w-3 h-3" />
        +2.5%
      </div>
    </div>
    <div>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <h3 className="text-4xl font-black text-slate-900 mb-2">{value}</h3>
      <p className="text-sm text-slate-500 font-medium">{subValue}</p>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    activeTeachers: 0,
    absentToday: 0
  });

  useEffect(() => {
    const students: Student[] = JSON.parse(localStorage.getItem('hadirin_students') || '[]');
    const attendances: Attendance[] = JSON.parse(localStorage.getItem('hadirin_attendances') || '[]');
    const today = format(new Date(), 'yyyy-MM-dd');
    
    const todayAttendances = attendances.filter(a => a.date === today);
    const presentSiswa = todayAttendances.filter(a => a.type === 'siswa' && a.status === 'hadir').length;
    const presentGuru = todayAttendances.filter(a => a.type === 'guru' && a.status === 'hadir').length;
    const absentSiswa = todayAttendances.filter(a => a.type === 'siswa' && (a.status === 'alpa' || a.status === 'sakit' || a.status === 'izin')).length;

    setStats({
      totalStudents: students.length,
      presentToday: presentSiswa,
      activeTeachers: presentGuru,
      absentToday: absentSiswa
    });
  }, []);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-2">Ringkasan Data</h2>
          <p className="text-slate-500 text-lg">Selamat bekerja! Berikut adalah statistik kehadiran hari ini.</p>
        </div>
        <div className="flex items-center gap-4 px-6 py-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <CalendarIcon className="w-6 h-6 text-blue-600" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase">Hari Ini</span>
            <span className="font-bold text-slate-700">
              {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard 
          label="Total Siswa" 
          value={stats.totalStudents.toLocaleString()} 
          subValue="Siswa terdaftar"
          icon={Users}
          color="bg-blue-600"
          delay={0.1}
        />
        <StatCard 
          label="Siswa Hadir" 
          value={stats.presentToday.toLocaleString()} 
          subValue="Hadir hari ini"
          icon={UserCheck}
          color="bg-emerald-500"
          delay={0.2}
        />
        <StatCard 
          label="Guru Hadir" 
          value={stats.activeTeachers.toLocaleString()} 
          subValue="Guru aktif mengajar"
          icon={Clock}
          color="bg-amber-500"
          delay={0.3}
        />
        <StatCard 
          label="Siswa Absen" 
          value={stats.absentToday.toLocaleString()} 
          subValue="Izin, Sakit, Alpa"
          icon={AlertCircle}
          color="bg-rose-500"
          delay={0.4}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Grafik Kehadiran Mingguan</h3>
          <div className="h-64 flex items-end justify-between gap-4">
            {[45, 60, 85, 70, 90, 80, 95].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                <div className="w-full relative">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    className="w-full bg-slate-100 rounded-2xl group-hover:bg-blue-100 transition-colors relative overflow-hidden"
                  >
                    <div className="absolute bottom-0 left-0 right-0 bg-blue-600 h-1/2 opacity-20"></div>
                  </motion.div>
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase">
                  {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-blue-700 p-10 rounded-[3rem] text-white shadow-2xl shadow-blue-900/20 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Pengumuman Sekolah</h3>
            <p className="text-blue-100 leading-relaxed mb-8">
              Rapat koordinasi guru akan dilaksanakan besok pukul 14:00 di ruang Aula Utama. Harap hadir tepat waktu.
            </p>
          </div>
          <button className="relative z-10 w-full py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl font-bold transition-all">
            Lihat Detail
          </button>
        </div>
      </div>
    </div>
  );
}
