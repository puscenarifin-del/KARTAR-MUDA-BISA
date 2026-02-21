
import React, { useState } from 'react';
import { 
  FileText, Download, ExternalLink, Info, 
  Newspaper, Briefcase, Heart, Calendar, 
  ChevronRight, Search, Filter, Share2
} from 'lucide-react';
import { useContent } from '../src/context/ContentContext';

interface InfoCardProps {
  item: any;
}

const InfoCard: React.FC<InfoCardProps> = ({ item }) => (
  <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
    <div className="relative h-48 overflow-hidden">
      <img 
        src={item.gambar} 
        alt={item.judul} 
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
      />
      <div className="absolute top-4 left-4">
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
          item.kategori === 'Lowongan Kerja' ? 'bg-blue-600 text-white' :
          item.kategori === 'Kegiatan' ? 'bg-amber-500 text-white' :
          item.kategori === 'Program Sosial' ? 'bg-rose-500 text-white' :
          'bg-slate-800 text-white'
        }`}>
          {item.kategori}
        </span>
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
        <Calendar size={12} />
        <span>{new Date(item.tanggal).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition">
        {item.judul}
      </h3>
      <p className="text-slate-500 text-sm line-clamp-2 mb-6 leading-relaxed">
        {item.konten}
      </p>
      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <button className="text-blue-600 font-black text-xs uppercase tracking-widest flex items-center space-x-1 hover:space-x-2 transition-all">
          <span>Baca Selengkapnya</span>
          <ChevronRight size={14} />
        </button>
        <button className="p-2 text-slate-300 hover:text-blue-600 transition">
          <Share2 size={16} />
        </button>
      </div>
    </div>
  </div>
);

export default function PublicInfoPage() {
  const [activeTab, setActiveTab] = useState('Semua');
  const { infoItems } = useContent();

  const categories = [
    { name: 'Semua', icon: Newspaper },
    { name: 'Kegiatan', icon: Calendar },
    { name: 'Lowongan Kerja', icon: Briefcase },
    { name: 'Program Sosial', icon: Heart },
  ];

  const filteredItems = activeTab === 'Semua' 
    ? infoItems 
    : infoItems.filter(item => item.kategori === activeTab);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header Section */}
      <div className="bg-white border-b border-slate-200 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
                Informasi & <span className="text-blue-600">Buletin Digital</span>
              </h1>
              <p className="text-slate-500 font-medium text-lg">
                Pusat informasi kegiatan, peluang kerja, dan aksi sosial Karang Taruna Kota Surabaya.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Cari informasi..."
                  className="pl-12 pr-6 py-4 bg-slate-50 border-none rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-80 shadow-inner"
                />
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-3 mt-12">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveTab(cat.name)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl text-sm font-black transition-all ${
                  activeTab === cat.name 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                    : 'bg-white border border-slate-100 text-slate-500 hover:border-blue-200'
                }`}
              >
                <cat.icon size={18} />
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <InfoCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Filter className="text-slate-300" size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Belum Ada Informasi</h3>
            <p className="text-slate-500">Informasi untuk kategori ini akan segera diupdate oleh Admin.</p>
          </div>
        )}

        {/* Documents Section (Moved to bottom as secondary) */}
        <div className="mt-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-900">Dokumen Publik</h2>
              <p className="text-slate-500 text-sm font-medium">Regulasi, AD/ART, dan Laporan Resmi</p>
            </div>
            <button className="text-blue-600 font-bold text-sm flex items-center space-x-1">
              <span>Lihat Semua</span>
              <ChevronRight size={16} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'AD/ART Karang Taruna 2020', size: '2.4 MB', date: '12 Jan 2020' },
              { title: 'Peraturan Walikota No. 12 Tahun 2021', size: '1.1 MB', date: '05 Mar 2021' },
              { title: 'Panduan Administrasi Digital KARI-B', size: '4.5 MB', date: '10 Feb 2026' },
              { title: 'Laporan Tahunan Karang Taruna 2025', size: '8.2 MB', date: '30 Dec 2025' },
            ].map((doc, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between hover:border-blue-200 transition group">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{doc.title}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{doc.date} • {doc.size}</p>
                  </div>
                </div>
                <button className="p-3 text-slate-300 hover:text-blue-600 transition">
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-24 bg-blue-900 rounded-[3rem] p-12 text-white relative overflow-hidden text-center">
          <div className="relative z-10">
            <Info className="mx-auto mb-6 text-blue-300" size={48} />
            <h3 className="text-3xl font-black mb-4">Ingin Publikasi Kegiatan?</h3>
            <p className="text-blue-200 max-w-xl mx-auto mb-8 font-medium">
              Khusus pengurus Karang Taruna tingkat Kecamatan dan Kelurahan, Anda dapat mengajukan publikasi kegiatan melalui dashboard admin masing-masing wilayah.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-black text-sm flex items-center space-x-2 hover:bg-blue-50 transition">
                <span>Hubungi Admin Kota</span>
                <ExternalLink size={16} />
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>
      </div>
    </div>
  );
}
