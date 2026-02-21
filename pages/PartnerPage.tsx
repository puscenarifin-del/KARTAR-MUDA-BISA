
import React from 'react';
import { Handshake, CheckCircle, ArrowRight, ExternalLink } from 'lucide-react';

export default function PartnerPage() {
  const partners = [
    { name: 'Pemkot Surabaya', role: 'Pembina Umum', img: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Logo_Kota_Surabaya.png' },
    { name: 'Dinas Sosial', role: 'Pembina Teknis', img: 'https://picsum.photos/id/10/200/200' },
    { name: 'Bank Jatim', role: 'Mitra Strategis', img: 'https://picsum.photos/id/20/200/200' },
    { name: 'PLN Peduli', role: 'Mitra CSR', img: 'https://picsum.photos/id/30/200/200' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl mb-6">
          <Handshake size={32} />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Kemitraan & Kolaborasi</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Membangun sinergi antara Karang Taruna, Pemerintah, dan Sektor Swasta untuk menciptakan dampak sosial yang lebih luas bagi warga Surabaya.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
        {partners.map((partner, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center hover:shadow-xl transition-all duration-300 group">
            <div className="w-24 h-24 mx-auto mb-6 grayscale group-hover:grayscale-0 transition-all">
              <img src={partner.img} alt={partner.name} className="w-full h-full object-contain" />
            </div>
            <h3 className="font-bold text-slate-800 mb-1">{partner.name}</h3>
            <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{partner.role}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white overflow-hidden relative">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Ingin Menjadi Mitra Kami?</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Kami membuka peluang kolaborasi bagi perusahaan, komunitas, maupun instansi yang ingin berkontribusi dalam pemberdayaan pemuda di Surabaya.
            </p>
            <div className="space-y-4 mb-10">
              {[
                'Program CSR Terukur',
                'Akses ke 12.000+ Pemuda Aktif',
                'Publikasi di Media Resmi Kartar',
                'Dukungan Operasional Lapangan'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle className="text-emerald-500" size={20} />
                  <span className="text-slate-300">{item}</span>
                </div>
              ))}
            </div>
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center space-x-2 hover:bg-blue-700 transition">
              <span>Ajukan Proposal Kemitraan</span>
              <ArrowRight size={20} />
            </button>
          </div>
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://picsum.photos/id/101/300/400" className="rounded-2xl w-full h-64 object-cover" alt="Collab 1" />
                <img src="https://picsum.photos/id/102/300/200" className="rounded-2xl w-full h-40 object-cover" alt="Collab 2" />
              </div>
              <div className="space-y-4 pt-8">
                <img src="https://picsum.photos/id/103/300/200" className="rounded-2xl w-full h-40 object-cover" alt="Collab 3" />
                <img src="https://picsum.photos/id/104/300/400" className="rounded-2xl w-full h-64 object-cover" alt="Collab 4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
