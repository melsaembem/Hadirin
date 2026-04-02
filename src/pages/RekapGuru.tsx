import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Calendar as CalendarIcon, Search, AlertCircle } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { Attendance, User } from '../types';

export default function RekapGuru() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [search, setSearch] = useState('');

  // Mock Teachers (In a real app, this would come from Supabase Auth/Users table)
  const teachers = [
    { id: '1', name: 'Admin Utama', role: 'admin' },
    { id: '2', name: 'Guru Pengajar', role: 'guru' }
  ];

  useEffect(() => {
    const savedAttendances = JSON.parse(localStorage.getItem('hadirin_attendances') || '[]');
    setAttendances(savedAttendances.filter((a: Attendance) => a.type === 'guru'));
  }, []);

  const days = eachDayOfInterval({
    start: startOfMonth(selectedMonth),
    end: endOfMonth(selectedMonth)
  });

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'hadir': return 'text-emerald-600 bg-emerald-50';
      case 'izin': return 'text-blue-600 bg-blue-50';
      case 'sakit': return 'text-amber-600 bg-amber-50';
      case 'alpa': return 'text-rose-600 bg-rose-50';
      default: return 'text-slate-300';
    }
  };

  const getStatusInitial = (status: string) => {
    switch (status) {
      case 'hadir': return 'H';
      case 'izin': return 'I';
      case 'sakit': return 'S';
      case 'alpa': return 'A';
      default: return '-';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Rekap Absensi Guru</h2>
          <p className="text-slate-500">Laporan kehadiran tenaga pendidik per bulan.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm">
            <Download className="w-5 h-5" />
            Ekspor PDF
          </button>
          <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Laporan Excel
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari nama guru..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="relative min-w-[220px]">
            <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="month"
              value={format(selectedMonth, 'yyyy-MM')}
              onChange={(e) => setSelectedMonth(new Date(e.target.value))}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-slate-50">
              <tr>
                <th className="sticky left-0 z-10 bg-slate-50 px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider border-r border-slate-100">Guru</th>
                {days.map(day => (
                  <th key={day.toString()} className="px-3 py-4 text-center text-[10px] font-bold text-slate-400 border-r border-slate-100 min-w-[40px]">
                    {format(day, 'd')}
                  </th>
                ))}
                <th className="px-4 py-4 text-center text-xs font-bold text-emerald-600 uppercase">H</th>
                <th className="px-4 py-4 text-center text-xs font-bold text-blue-600 uppercase">I</th>
                <th className="px-4 py-4 text-center text-xs font-bold text-amber-600 uppercase">S</th>
                <th className="px-4 py-4 text-center text-xs font-bold text-rose-600 uppercase">A</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTeachers.length > 0 ? (
                filteredTeachers.map((teacher) => {
                  const teacherAttendances = attendances.filter(a => a.userId === teacher.id);
                  const stats = {
                    hadir: teacherAttendances.filter(a => a.status === 'hadir').length,
                    izin: teacherAttendances.filter(a => a.status === 'izin').length,
                    sakit: teacherAttendances.filter(a => a.status === 'sakit').length,
                    alpa: teacherAttendances.filter(a => a.status === 'alpa').length,
                  };

                  return (
                    <tr key={teacher.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="sticky left-0 z-10 bg-white px-8 py-4 border-r border-slate-100 group-hover:bg-slate-50">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 truncate max-w-[150px]">{teacher.name}</span>
                          <span className="text-[10px] text-slate-400 font-medium capitalize">{teacher.role}</span>
                        </div>
                      </td>
                      {days.map(day => {
                        const attendance = teacherAttendances.find(a => isSameDay(new Date(a.date), day));
                        return (
                          <td key={day.toString()} className="px-1 py-4 text-center border-r border-slate-100">
                            <span className={cn(
                              "inline-flex w-7 h-7 items-center justify-center rounded-lg text-[10px] font-bold",
                              attendance ? getStatusColor(attendance.status) : "text-slate-200"
                            )}>
                              {attendance ? getStatusInitial(attendance.status) : '-'}
                            </span>
                          </td>
                        );
                      })}
                      <td className="px-4 py-4 text-center font-bold text-emerald-600 bg-emerald-50/30">{stats.hadir}</td>
                      <td className="px-4 py-4 text-center font-bold text-blue-600 bg-blue-50/30">{stats.izin}</td>
                      <td className="px-4 py-4 text-center font-bold text-amber-600 bg-amber-50/30">{stats.sakit}</td>
                      <td className="px-4 py-4 text-center font-bold text-rose-600 bg-rose-50/30">{stats.alpa}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={days.length + 5} className="px-8 py-20 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-3">
                      <AlertCircle className="w-10 h-10 text-slate-300" />
                      <p>Tidak ada data rekap ditemukan.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
