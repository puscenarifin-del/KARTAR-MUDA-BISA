
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, Users, FileText, Info, ShieldCheck, 
  Menu, X, LayoutDashboard, Search, LogIn 
} from 'lucide-react';

import HomePage from '@/pages/HomePage';
import HistoryPage from '@/pages/HistoryPage';
import PublicInfoPage from '@/pages/PublicInfoPage';
import SKDatabasePage from '@/pages/SKDatabasePage';
import RegistrationPage from '@/pages/RegistrationPage';
import CheckNIKPage from '@/pages/CheckNIKPage';
import AdminDashboard from '@/pages/AdminDashboard';
import PartnerPage from '@/pages/PartnerPage';

import { LOGO_URL } from './src/constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/', icon: Home },
    { name: 'Sejarah', path: '/sejarah', icon: Info },
    { name: 'Informasi', path: '/informasi', icon: FileText },
    { name: 'Platform Ekosistem', path: '/sk', icon: ShieldCheck },
    { name: 'Cek NIK', path: '/cek-nik', icon: Search },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src={LOGO_URL} 
                alt="Logo Karang Taruna" 
                className="w-12 h-12 object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <h1 className="text-xl font-bold text-blue-900 leading-none">KARI-B</h1>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Karang Taruna Muda Bisa</p>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                  location.pathname === link.path ? 'text-blue-700' : 'text-slate-600 hover:text-blue-700'
                }`}
              >
                <link.icon size={18} />
                <span>{link.name}</span>
              </Link>
            ))}
            <Link 
              to="/admin" 
              className="bg-blue-800 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-900 transition shadow-lg flex items-center space-x-2"
            >
              <LogIn size={16} />
              <span>Admin</span>
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-2">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 text-slate-700"
            >
              <link.icon size={20} />
              <span>{link.name}</span>
            </Link>
          ))}
          <Link 
            to="/admin" 
            onClick={() => setIsOpen(false)}
            className="flex items-center space-x-3 p-3 rounded-xl bg-blue-800 text-white"
          >
            <LayoutDashboard size={20} />
            <span>Dashboard Admin</span>
          </Link>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-1">
        <div className="flex items-center space-x-3 mb-6">
          <img 
            src={LOGO_URL} 
            alt="Logo Karang Taruna" 
            className="w-12 h-12 object-contain"
            referrerPolicy="no-referrer"
          />
          <h1 className="text-xl font-bold text-white uppercase">KARI-B</h1>
        </div>
        <p className="text-sm leading-relaxed mb-6">
          Platform Ekosistem Digital Karang Taruna Kota Surabaya. Memberdayakan pemuda melalui teknologi, kolaborasi, dan ekonomi kreatif.
        </p>
        <div className="flex space-x-4">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition cursor-pointer">f</div>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-400 transition cursor-pointer">t</div>
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 transition cursor-pointer">ig</div>
        </div>
      </div>
      
      <div>
        <h3 className="text-white font-bold mb-6 border-b border-slate-700 pb-2">Menu Cepat</h3>
        <ul className="space-y-3 text-sm">
          <li><Link to="/sejarah" className="hover:text-blue-400">Tentang Kami</Link></li>
          <li><Link to="/informasi" className="hover:text-blue-400">Informasi Publik</Link></li>
          <li><Link to="/sk" className="hover:text-blue-400">Platform Ekosistem</Link></li>
          <li><Link to="/daftar" className="hover:text-blue-400">Daftar Anggota</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="text-white font-bold mb-6 border-b border-slate-700 pb-2">Kontak</h3>
        <ul className="space-y-3 text-sm">
          <li>Dinas Sosial Kota Surabaya</li>
          <li>Jl. Arif Rahman Hakim No.131</li>
          <li>Telp: (031) 5916287</li>
          <li>Email: kartar@surabaya.go.id</li>
        </ul>
      </div>

      <div>
        <h3 className="text-white font-bold mb-6 border-b border-slate-700 pb-2">Didukung Oleh</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold">PEMKOT SBY</div>
          <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold">DINSOS SBY</div>
          <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold">BANK JATIM</div>
          <div className="h-10 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold">KARTAR JATIM</div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
      &copy; {new Date().getFullYear()} Karang Taruna Kota Surabaya. Dikelola oleh Bidang Data & Informasi.
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sejarah" element={<HistoryPage />} />
          <Route path="/informasi" element={<PublicInfoPage />} />
          <Route path="/sk" element={<SKDatabasePage />} />
          <Route path="/daftar" element={<RegistrationPage />} />
          <Route path="/cek-nik" element={<CheckNIKPage />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/mitra" element={<PartnerPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
