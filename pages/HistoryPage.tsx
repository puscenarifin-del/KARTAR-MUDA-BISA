
import React, { useState } from 'react';
import { Target, Users, BookOpen, X, Linkedin, Mail, Twitter } from 'lucide-react';
import { useContent } from '../src/context/ContentContext';
import { LeaderProfile } from '../types';

const ProfileModal = ({ leader, onClose }: { leader: LeaderProfile; onClose: () => void }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
    <div className="bg-white rounded-[2.5rem] max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
      <div className="relative h-48 bg-blue-900">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition"
        >
          <X size={20} />
        </button>
        <div className="absolute -bottom-16 left-10">
          <img 
            src={leader.foto} 
            alt={leader.nama} 
            className="w-32 h-32 rounded-3xl object-cover border-4 border-white shadow-xl"
          />
        </div>
      </div>
      <div className="pt-20 pb-10 px-10">
        <h3 className="text-2xl font-black text-slate-900 mb-1">{leader.nama}</h3>
        <p className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-6">{leader.jabatan}</p>
        
        <div className="space-y-4">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-tighter">Tentang Profil</h4>
          <p className="text-slate-600 leading-relaxed italic">
            "{leader.bio}"
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-100 flex items-center space-x-4">
          {leader.sosmed?.linkedin && (
            <a href={leader.sosmed.linkedin} className="p-3 bg-slate-50 text-slate-400 hover:text-blue-700 hover:bg-blue-50 rounded-2xl transition">
              <Linkedin size={20} />
            </a>
          )}
          {leader.sosmed?.email && (
            <a href={`mailto:${leader.sosmed.email}`} className="p-3 bg-slate-50 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition">
              <Mail size={20} />
            </a>
          )}
          {leader.sosmed?.twitter && (
            <a href={leader.sosmed.twitter} className="p-3 bg-slate-50 text-slate-400 hover:text-blue-400 hover:bg-blue-50 rounded-2xl transition">
              <Twitter size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default function HistoryPage() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);
  const { leaders } = useContent();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto text-center mb-20">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Sejarah & Visi Misi</h1>
        <p className="text-slate-600 text-lg leading-relaxed">
          Mengenal lebih dekat Karang Taruna Kota Surabaya, perjalanan kami membangun kota pahlawan melalui pemberdayaan generasi muda.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
            <BookOpen size={24} />
          </div>
          <h2 className="text-2xl font-bold mb-6">Sejarah Karang Taruna</h2>
          <div className="space-y-4 text-slate-600 leading-relaxed text-sm">
            <p>
              Karang Taruna lahir pada tanggal 26 September 1960 di Kampung Melayu, Jakarta sebagai perwujudan kepedulian sosial generasi muda terhadap lingkungannya.
            </p>
            <p>
              Di Kota Surabaya, Karang Taruna telah berkembang menjadi organisasi plat merah yang paling masif di tingkat akar rumput, mendampingi program-program Pemerintah Kota Surabaya dalam menangani masalah sosial (PMKS) dan pemberdayaan ekonomi kreatif pemuda.
            </p>
          </div>
        </div>

        <div className="bg-blue-900 p-10 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="w-12 h-12 bg-yellow-400 text-blue-900 rounded-2xl flex items-center justify-center mb-6">
            <Target size={24} />
          </div>
          <h2 className="text-2xl font-bold mb-8">Visi & Misi</h2>
          <div className="space-y-6">
            <div>
              <h4 className="text-yellow-400 font-bold uppercase text-xs tracking-widest mb-2">Visi</h4>
              <p className="text-lg font-medium leading-snug">
                "Terwujudnya Pemuda Surabaya yang Berdaya Saing, Inovatif, dan Memiliki Kepedulian Sosial Tinggi."
              </p>
            </div>
            <div>
              <h4 className="text-yellow-400 font-bold uppercase text-xs tracking-widest mb-2">Misi</h4>
              <ul className="space-y-3 text-sm text-blue-100">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0"></div>
                  <span>Mempererat kesetiakawanan sosial antar warga.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0"></div>
                  <span>Mengembangkan minat dan bakat pemuda dalam ekonomi kreatif.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0"></div>
                  <span>Meningkatkan kolaborasi dengan Pemerintah Kota Surabaya.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">Struktur Kepengurusan</h2>
          <p className="text-slate-500 font-medium tracking-widest uppercase text-xs">Periode Bakti 2026 - 2031</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {leaders.map((leader) => (
            <div 
              key={leader.id}
              className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer"
              onClick={() => setSelectedLeader(leader)}
            >
              <div className="relative mb-6 overflow-hidden rounded-[2rem]">
                <img 
                  src={leader.foto} 
                  alt={leader.nama} 
                  className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                  {leader.nama}
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {leader.jabatan}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedLeader && (
        <ProfileModal 
          leader={selectedLeader} 
          onClose={() => setSelectedLeader(null)} 
        />
      )}

      <div className="bg-slate-900 p-12 rounded-[3rem] text-center relative overflow-hidden">
        <div className="relative z-10">
          <Users size={48} className="text-blue-400 mx-auto mb-6" />
          <h2 className="text-3xl font-black text-white mb-4">Bergabung Bersama Kami</h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-8">
            Jadilah bagian dari perubahan besar untuk Kota Surabaya. Daftarkan diri Anda sebagai anggota Karang Taruna di kelurahan masing-masing.
          </p>
          <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-900/20">
            Daftar Sekarang
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </div>
    </div>
  );
}
