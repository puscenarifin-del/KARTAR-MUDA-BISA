
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, MapPin, Activity, CheckCircle, ChevronRight, Search, UserPlus } from 'lucide-react';
import { LOGO_URL } from '../src/constants';

const StatCard = ({ icon: Icon, label, value, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
      <Icon className="text-white" size={24} />
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
    </div>
  </div>
);

const PartnerLogo = ({ name, src }: { name: string, src: string }) => (
  <div className="group flex flex-col items-center">
    <div className="w-32 h-20 grayscale hover:grayscale-0 transition-all duration-300 flex items-center justify-center p-4">
      <img src={src} alt={name} className="max-h-full max-w-full object-contain" />
    </div>
    <span className="text-[10px] text-slate-400 group-hover:text-blue-600 font-bold uppercase tracking-widest">{name}</span>
  </div>
);

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      title: "Membangun Surabaya Melalui Kreativitas Pemuda",
      desc: "Karang Taruna Kota Surabaya hadir sebagai wadah pengembangan generasi muda yang aktif, kreatif, dan inovatif.",
      img: "https://picsum.photos/id/1/1200/600"
    },
    {
      title: "Kolaborasi Sosial Tanpa Batas",
      desc: "Menggerakkan 154 Kelurahan untuk peduli terhadap sesama dan lingkungan sekitar.",
      img: "https://picsum.photos/id/2/1200/600"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        {slides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ${idx === activeSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <img src={slide.img} className="w-full h-full object-cover brightness-[0.4]" alt="Hero" />
            <div className="absolute inset-0 flex items-center px-4">
              <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl text-white">
                  <div className="flex items-center space-x-3 mb-6">
                    <img 
                      src={LOGO_URL} 
                      alt="Logo Karang Taruna" 
                      className="w-12 h-12 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <span className="bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
                      Official Karang Taruna Surabaya
                    </span>
                  </div>
                  <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
                    {slide.desc}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/daftar" className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-blue-700 transition shadow-xl">
                      <UserPlus size={20} />
                      <span>Daftar Anggota</span>
                    </Link>
                    <Link to="/cek-nik" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-white/20 transition">
                      <Search size={20} />
                      <span>Cek Status NIK</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Slider Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3">
          {slides.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 rounded-full transition-all ${idx === activeSlide ? 'w-8 bg-blue-500' : 'w-2 bg-white/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard icon={Users} label="Total Anggota" value="12.450+" color="bg-blue-600" />
          <StatCard icon={MapPin} label="Kecamatan" value="31" color="bg-emerald-500" />
          <StatCard icon={MapPin} label="Kelurahan" value="154" color="bg-amber-500" />
          <StatCard icon={Activity} label="Program Aktif" value="84" color="bg-rose-500" />
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Membangun Bersama</h2>
          <h3 className="text-3xl font-bold text-slate-900 mb-12">Didukung Oleh</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <PartnerLogo name="Pemkot Surabaya" src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Logo_Kota_Surabaya.png" />
            <PartnerLogo name="Dinas Sosial" src="https://picsum.photos/id/10/200/200" />
            <PartnerLogo name="Bank Jatim" src="https://picsum.photos/id/20/200/200" />
            <PartnerLogo name="PLN Peduli" src="https://picsum.photos/id/30/200/200" />
            <PartnerLogo name="Telkom Indonesia" src="https://picsum.photos/id/40/200/200" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="bg-gradient-kartar rounded-[2.5rem] p-8 md:p-16 text-white overflow-hidden relative shadow-2xl">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Sudah Menjadi Anggota Karang Taruna?</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Nikmati kemudahan administrasi digital, validasi SK real-time, dan kartu anggota digital yang bisa digunakan untuk berbagai program kemitraan.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  "Validasi SK Otomatis lewat QR Code",
                  "ID Card Digital Resmi Pemkot",
                  "Akses Lowongan Kerja & Pelatihan",
                  "Poin Keaktifan Kegiatan"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="text-yellow-400" size={20} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/cek-nik" className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-xl font-extrabold inline-flex items-center space-x-2 hover:bg-yellow-300 transition">
                <span>Cek NIK Sekarang</span>
                <ChevronRight size={20} />
              </Link>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <img src="https://picsum.photos/id/24/600/600" className="rounded-3xl shadow-2xl rotate-3 relative z-10" alt="Member" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
