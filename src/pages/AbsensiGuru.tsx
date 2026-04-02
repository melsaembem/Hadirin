import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, Calendar as CalendarIcon, AlertCircle, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';
import { Attendance, User } from '../types';

export default function AbsensiGuru() {
  const [status, setStatus] = useState<'hadir' | 'izin' | 'sakit' | 'alpa' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastAttendance, setLastAttendance] = useState<Attendance | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('hadirin_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      
      // Check if already attended today
      const attendances: Attendance[] = JSON.parse(localStorage.getItem('hadirin_attendances') || '[]');
      const today = format(new Date(), 'yyyy-MM-dd');
      const todayAttendance = attendances.find(a => a.userId === parsedUser.id && a.date === today && a.type === 'guru');
      if (todayAttendance) {
        setLastAttendance(todayAttendance);
        setStatus(todayAttendance.status);
      }
    }
  }, []);

  const handleSubmit = async () => {
    if (!status || !user) return;
    setIsSubmitting(true);

    // Mock API call
    setTimeout(() => {
      const newAttendance: Attendance = {
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        date: format(new Date(), 'yyyy-MM-dd'),
        status: status,
        type: 'guru'
      };

      const attendances: Attendance[] = JSON.parse(localStorage.getItem('hadirin_attendances') || '[]');
      const updatedAttendances = [...attendances.filter(a => !(a.userId === user.id && a.date === newAttendance.date && a.type === 'guru')), newAttendance];
      localStorage.setItem('hadirin_attendances', JSON.stringify(updatedAttendances));
      
      setLastAttendance(newAttendance);
      setIsSubmitting(false);
    }, 1000);
  };

  const options = [
    { id: 'hadir', label: 'Hadir', color: 'bg-emerald-500', icon: CheckCircle2 },
    { id: 'izin', label: 'Izin', color: 'bg-blue-500', icon: Clock },
    { id: 'sakit', label: 'Sakit', color: 'bg-amber-500', icon: AlertCircle },
    { id: 'alpa', label: 'Alpa', color: 'bg-rose-500', icon: AlertCircle },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 lg:p-12"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Absensi Mandiri</h2>
            <p className="text-slate-500">Silakan pilih status kehadiran Anda hari ini.</p>
          </div>
          <div className="flex items-center gap-4 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
            <CalendarIcon className="w-5 h-5 text-blue-600" />
            <span className="font-semibold text-slate-700">
              {format(new Date(), 'EEEE, d MMMM yyyy', { locale: id })}
            </span>
          </div>
        </div>

        {lastAttendance ? (
          <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-200">
              <CheckCircle2 className="text-white w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-emerald-900 mb-2">Absensi Berhasil!</h3>
            <p className="text-emerald-700 mb-6">
              Anda telah melakukan absensi dengan status <span className="font-bold uppercase">{lastAttendance.status}</span> pada pukul {format(new Date(), 'HH:mm')}.
            </p>
            <button 
              onClick={() => setLastAttendance(null)}
              className="text-emerald-600 font-semibold hover:underline"
            >
              Ubah Kehadiran
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setStatus(opt.id as any)}
                  className={cn(
                    "relative p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 group",
                    status === opt.id 
                      ? "border-blue-500 bg-blue-50/50" 
                      : "border-slate-100 hover:border-slate-200 hover:bg-slate-50"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                    opt.color,
                    "text-white shadow-lg"
                  )}>
                    <opt.icon className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-slate-700">{opt.label}</span>
                  {status === opt.id && (
                    <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="text-white w-4 h-4" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleSubmit}
              disabled={!status || isSubmitting}
              className={cn(
                "w-full py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-3",
                (!status || isSubmitting) && "opacity-50 cursor-not-allowed"
              )}
            >
              {isSubmitting ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                "Simpan Kehadiran"
              )}
            </button>
          </div>
        )}
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Waktu Masuk</p>
            <p className="text-lg font-bold text-slate-900">07:00 - 08:00</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Status Hari Ini</p>
            <p className="text-lg font-bold text-slate-900">{lastAttendance ? 'Sudah Absen' : 'Belum Absen'}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Lokasi</p>
            <p className="text-lg font-bold text-slate-900">Sekolah Utama</p>
          </div>
        </div>
      </div>
    </div>
  );
}
