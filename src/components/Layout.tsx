import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  Users, 
  FileText, 
  UserPlus, 
  LogOut,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Role } from '../types';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  to: string;
  active?: boolean;
  onClick?: () => void;
  submenu?: { label: string; to: string }[];
  key?: string;
}

const SidebarItem = ({ icon: Icon, label, to, active, onClick, submenu }: SidebarItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasSubmenu = submenu && submenu.length > 0;

  return (
    <div className="mb-1">
      <Link
        to={hasSubmenu ? '#' : to}
        onClick={(e) => {
          if (hasSubmenu) {
            e.preventDefault();
            setIsOpen(!isOpen);
          } else if (onClick) {
            onClick();
          }
        }}
        className={cn(
          "flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
          active && !hasSubmenu 
            ? "bg-sky-500 text-white shadow-lg shadow-sky-200" 
            : "text-slate-600 hover:bg-slate-100"
        )}
      >
        <div className="flex items-center gap-3">
          <Icon className={cn("w-5 h-5", active && !hasSubmenu ? "text-white" : "text-slate-400 group-hover:text-sky-500")} />
          <span className="font-medium">{label}</span>
        </div>
        {hasSubmenu && (
          <ChevronRight className={cn("w-4 h-4 transition-transform", isOpen && "rotate-90")} />
        )}
      </Link>
      
      <AnimatePresence>
        {hasSubmenu && isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden ml-9 mt-1 space-y-1"
          >
            {submenu.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClick}
                className="block px-4 py-2 text-sm text-slate-500 hover:text-sky-500 rounded-lg hover:bg-slate-50 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Layout({ children, role }: { children: React.ReactNode, role: Role }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('hadirin_user');
    navigate('/login');
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/app' },
    { icon: UserCheck, label: 'Absensi Guru', to: '/app/absensi-guru' },
    { icon: Users, label: 'Absensi Siswa', to: '/app/absensi-siswa' },
    { 
      icon: FileText, 
      label: 'Rekap Absensi', 
      to: '#',
      submenu: role === 'admin' 
        ? [{ label: 'Absensi Guru', to: '/app/rekap-guru' }, { label: 'Absensi Siswa', to: '/app/rekap-siswa' }]
        : [{ label: 'Absensi Siswa', to: '/app/rekap-siswa' }]
    },
    ...(role === 'admin' ? [{ icon: UserPlus, label: 'Data Siswa', to: '/app/data-siswa' }] : [])
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <UserCheck className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-900 to-blue-600 bg-clip-text text-transparent">
            Hadirin
          </h1>
        </div>

        <nav className="flex-1">
          {menuItems.map((item) => (
            <SidebarItem 
              key={item.label} 
              {...item} 
              active={location.pathname === item.to} 
            />
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 font-bold">
              {role === 'admin' ? 'AD' : 'GR'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {role === 'admin' ? 'Administrator' : 'Guru Pengajar'}
              </p>
              <p className="text-xs text-slate-500 capitalize">{role}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Sidebar Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed inset-y-0 left-0 w-72 bg-white z-50 p-6 lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-600 rounded-xl flex items-center justify-center">
                    <UserCheck className="text-white w-6 h-6" />
                  </div>
                  <h1 className="text-2xl font-bold text-blue-900">Hadirin</h1>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                  <X className="w-6 h-6 text-slate-500" />
                </button>
              </div>
              <nav>
                {menuItems.map((item) => (
                  <SidebarItem 
                    key={item.label} 
                    {...item} 
                    active={location.pathname === item.to}
                    onClick={() => setIsSidebarOpen(false)}
                  />
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
          >
            <Menu className="w-6 h-6 text-slate-600" />
          </button>

          <div className="hidden lg:block">
            <h2 className="text-lg font-semibold text-slate-800">
              {menuItems.find(item => item.to === location.pathname)?.label || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-2">
              <span className="text-sm font-medium text-slate-900">Selamat Datang</span>
              <span className="text-xs text-slate-500">Senin, 1 April 2026</span>
            </div>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </header>

        <div className="p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
