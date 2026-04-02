export type Role = 'admin' | 'guru';

export interface User {
  id: string;
  email: string;
  role: Role;
  name: string;
}

export interface Student {
  id: string;
  nisn: string;
  name: string;
  class: string;
}

export interface Attendance {
  id: string;
  userId?: string; // For teacher attendance
  studentId?: string; // For student attendance
  date: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alpa';
  type: 'guru' | 'siswa';
  recordedBy?: string; // Teacher ID who recorded student attendance
}
