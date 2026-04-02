import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, UserCheck, Calendar as CalendarIcon, Check, X, AlertCircle, Loader2, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { Student, Attendance, User } from '../types';

export default function AbsensiSiswa() {
  const [students, setStudents] = useState<Student[]>([]);
  const [attendances, setAttendances] = useState<Record<string, 'hadir' | 'izin' | 'sakit' | 'alpa'>>({});
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('Semua Kelas');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('hadirin_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const savedStudents = JSON.parse(localStorage.getItem('hadirin_students') || '[]');
    setStudents(savedStudents);

    // Load today's attendances
    const savedAttendances: Attendance[] = JSON.parse(localStorage.getItem('hadirin_attendances') || '[]');
    const today = format(new Date(), 'yyyy-MM-dd');
    const todaySiswa = savedAttendances.filter(a => a.date === today && a.type === 'siswa');
    
    const initialAttendances: Record<string, any> = {};
    todaySiswa.forEach(a => {
      if (a.studentId) initialAttendances[a.studentId] = a.status;
    });
    setAttendances(initialAttendances);
  }, []);

  const classes = ['Semua Kelas', ...new Set(students.map(s => s.class))];

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.nisn.includes(search);
    const matchesClass = selectedClass === 'Semua Kelas' || s.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const handleStatusChange = (studentId: string, status: 'hadir' | 'izin' | 'sakit' | 'alpa') => {
    setAttendances(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSaveAll = async () => {
    setIsSubmitting(true);
    const today = format(new Date(), 'yyyy-MM-dd');
    
    setTimeout(() => {
      const savedAttendances: Attendance[] = JSON.parse(localStorage.getItem('hadirin_attendances') || '[]');
      
      // Filter out existing student attendances for today to avoid duplicates
      const otherAttendances = savedAttendances.filter(a => !(a.date === today && a.type === 'siswa'));
      
      const newAttendances: Attendance[] = Object.entries(attendances).map(([studentId, status]) => ({
        id: Math.random().toString(36).substr(2, 9),
        studentId,
        date: today,
        status: status as 'hadir' | 'izin' | 'sakit' | 'alpa',
        type: 'siswa',
        recordedBy: user?.id
      }));

      localStorage.setItem('hadirin_attendances', JSON.stringify([...otherAttendances, ...newAttendances]));
      setIsSubmitting(false);
      alert('Absensi siswa berhasil disimpan!');
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Absensi Siswa</h2>
          <p className="text-slate-500">Kelola kehadiran siswa untuk hari ini.</p>
        </div>
        <div className="flex items-center gap-4 px-6 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <CalendarIcon className="w-5 h-5 text-blue-600" />
          <span className="font-semibold text-slate-700">
            {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari nama atau NISN..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="relative min-w-[200px]">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none"
            >
              {classes.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <button
            onClick={handleSaveAll}
            disabled={isSubmitting || Object.keys(attendances).length === 0}
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserCheck className="w-5 h-5" />}
            Simpan Semua
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Siswa</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">NISN</th>
                <th className="px-8 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Kelas</th>
                <th className="px-8 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Status Kehadiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-900">{student.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-slate-600 font-medium">{student.nisn}</td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                        {student.class}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center justify-center gap-2">
                        {[
                          { id: 'hadir', label: 'H', color: 'bg-emerald-500', hover: 'hover:bg-emerald-600' },
                          { id: 'izin', label: 'I', color: 'bg-blue-500', hover: 'hover:bg-blue-600' },
                          { id: 'sakit', label: 'S', color: 'bg-amber-500', hover: 'hover:bg-amber-600' },
                          { id: 'alpa', label: 'A', color: 'bg-rose-500', hover: 'hover:bg-rose-600' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => handleStatusChange(student.id, opt.id as any)}
                            title={opt.id}
                            className={cn(
                              "w-10 h-10 rounded-xl font-bold transition-all flex items-center justify-center",
                              attendances[student.id] === opt.id 
                                ? `${opt.color} text-white shadow-lg scale-110` 
                                : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-3">
                      <AlertCircle className="w-10 h-10 text-slate-300" />
                      <p>Tidak ada data siswa ditemukan.</p>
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
