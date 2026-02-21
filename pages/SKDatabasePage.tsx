
import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, Download, FileText, MapPin, QrCode } from 'lucide-react';
import { Tingkat, JenisSK, SKDocument } from '../types';
import { SURABAYA_DISTRICTS, getVillages } from '../data/surabaya';
import QRScanner from '../src/components/QRScanner';

export default function SKDatabasePage() {
  const [tingkat, setTingkat] = useState<string>('');
  const [kecamatan, setKecamatan] = useState<string>('');
  const [kelurahan, setKelurahan] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showScanner, setShowScanner] = useState(false);

  // Mock Data
  const [mockSKs] = useState<SKDocument[]>([
    {
      id: 'SK-001',
      nomorSk: '001/SK/KARTAR-SBY/II/2026',
      jenisSk: JenisSK.PENGURUS_KOTA,
      tingkat: Tingkat.KOTA,
      masaBakti: '2026-2031',
      tanggalTerbit: '2026-02-14',
      fileSk: '#',
      status: 'Aktif',
      qrValidasi: 'valid'
    },
    {
      id: 'SK-002',
      nomorSk: '005/SK/KARTAR-SBY/I/2026',
      jenisSk: JenisSK.PENGURUS_KECAMATAN,
      tingkat: Tingkat.KECAMATAN,
      kecamatan: 'Gubeng',
      masaBakti: '2026-2031',
      tanggalTerbit: '2026-01-20',
      fileSk: '#',
      status: 'Aktif',
      qrValidasi: 'valid'
    }
  ]);

  const filteredSKs = mockSKs.filter(sk => {
    if (tingkat && sk.tingkat !== tingkat) return false;
    if (kecamatan && sk.kecamatan !== kecamatan) return false;
    if (kelurahan && sk.kelurahan !== kelurahan) return false;
    if (searchQuery && !sk.nomorSk.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {showScanner && (
        <QRScanner 
          onScanSuccess={(text) => setSearchQuery(text)} 
          onClose={() => setShowScanner(false)} 
        />
      )}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4 flex items-center space-x-3">
          <ShieldCheck className="text-blue-600" size={36} />
          <span>Database Dokumen & SK</span>
        </h1>
        <p className="text-slate-600">Pencarian dokumen resmi Karang Taruna Kota Surabaya, validasi keaslian melalui sistem QR Code.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center space-x-2">
              <Filter size={18} className="text-blue-600" />
              <span>Filter Dokumen</span>
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Tingkat</label>
                <select 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  value={tingkat}
                  onChange={(e) => {
                    setTingkat(e.target.value);
                    setKecamatan('');
                    setKelurahan('');
                  }}
                >
                  <option value="">Semua Tingkat</option>
                  {Object.values(Tingkat).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {(tingkat === Tingkat.KECAMATAN || tingkat === Tingkat.KELURAHAN) && (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Kecamatan</label>
                  <select 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    value={kecamatan}
                    onChange={(e) => {
                      setKecamatan(e.target.value);
                      setKelurahan('');
                    }}
                  >
                    <option value="">Pilih Kecamatan</option>
                    {SURABAYA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              )}

              {tingkat === Tingkat.KELURAHAN && kecamatan && (
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Kelurahan</label>
                  <select 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    value={kelurahan}
                    onChange={(e) => setKelurahan(e.target.value)}
                  >
                    <option value="">Pilih Kelurahan</option>
                    {getVillages(kecamatan).map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>
              )}

              <button 
                onClick={() => {
                  setTingkat('');
                  setKecamatan('');
                  setKelurahan('');
                }}
                className="w-full py-3 text-xs font-bold text-slate-500 hover:text-blue-600 transition"
              >
                Reset Filter
              </button>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h4 className="font-bold text-blue-900 mb-2">Punya QR Code?</h4>
            <p className="text-xs text-blue-700 leading-relaxed mb-4">Pindai QR Code yang ada pada lembar SK untuk memvalidasi keaslian dokumen secara langsung.</p>
            <button 
              onClick={() => setShowScanner(true)}
              className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center justify-center space-x-2 hover:bg-blue-700 shadow-md"
            >
              <QrCode size={18} />
              <span>Validasi Sekarang</span>
            </button>
          </div>
        </aside>

        {/* Results */}
        <div className="lg:col-span-3 space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Cari Nomor SK atau Judul Dokumen..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-blue-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Nomor SK & Jenis</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Wilayah</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Masa Bakti</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredSKs.map((sk) => (
                  <tr key={sk.id} className="hover:bg-slate-50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                          <FileText size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{sk.nomorSk}</p>
                          <p className="text-xs text-slate-500">{sk.jenisSk}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-1 text-xs font-medium text-slate-600">
                        <MapPin size={14} />
                        <span>{sk.tingkat} {sk.kecamatan ? `- ${sk.kecamatan}` : ''} {sk.kelurahan ? `/ ${sk.kelurahan}` : ''}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-[10px] font-bold">
                        {sk.masaBakti}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 text-slate-400 hover:text-blue-600 transition" title="Lihat">
                          <Search size={18} />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-emerald-600 transition" title="Download PDF">
                          <Download size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredSKs.length === 0 && (
              <div className="p-12 text-center text-slate-400">
                <FileText className="mx-auto mb-4 opacity-20" size={64} />
                <p>Tidak ada dokumen yang ditemukan.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
