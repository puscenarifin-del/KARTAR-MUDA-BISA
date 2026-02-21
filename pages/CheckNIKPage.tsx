
import React, { useState, useRef } from 'react';
import { Search, UserCheck, Download, MapPin, Calendar, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import html2canvas from 'html2canvas';
import QRScanner from '../src/components/QRScanner';
import { LOGO_URL } from '../src/constants';

const DigitalIDCard = ({ member, cardRef }: any) => (
  <div className="relative group">
    <div 
      ref={cardRef}
      id="digital-id" 
      className="max-w-md mx-auto aspect-[1.6/1] bg-gradient-kartar rounded-2xl p-6 text-white relative shadow-2xl overflow-hidden"
      style={{ width: '100%', maxWidth: '450px' }}
    >
      {/* Decorative Background Patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '16px 16px' }}></div>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="bg-white p-1 rounded-lg">
            <img 
              src={LOGO_URL} 
              alt="Logo Karang Taruna" 
              className="w-8 h-8 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-sm font-black uppercase tracking-tight leading-none">Karang Taruna</h2>
            <p className="text-[9px] font-bold opacity-80 tracking-widest uppercase">Kota Surabaya</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-[9px] font-black bg-yellow-400 text-blue-900 px-3 py-1 rounded-full shadow-sm mb-1">
            MEMBER RESMI
          </div>
          <p className="text-[7px] font-bold opacity-50 uppercase tracking-tighter">ID Digital v1.0</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex space-x-6 mt-2 relative z-10">
        <div className="w-28 h-32 bg-white/20 rounded-xl overflow-hidden border-2 border-white/40 shadow-inner shrink-0">
          <img 
            src={member.foto || "https://picsum.photos/seed/user/300/400"} 
            alt="Foto Anggota" 
            className="w-full h-full object-cover" 
          />
        </div>
        <div className="flex-grow flex flex-col justify-between py-1">
          <div>
            <h3 className="text-xl font-black leading-tight mb-1 drop-shadow-md uppercase">{member.nama}</h3>
            <div className="inline-block bg-blue-950/30 px-2 py-0.5 rounded text-[10px] font-mono tracking-[0.2em] text-yellow-300 border border-white/10">
              {member.nik}
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-3 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                <MapPin size={8} className="text-yellow-400" />
              </div>
              <div className="text-[9px] uppercase font-bold">
                <span className="opacity-60 block text-[7px]">Kecamatan / Kelurahan</span>
                <span className="text-white">{member.kecamatan} / {member.kelurahan}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                <Calendar size={8} className="text-yellow-400" />
              </div>
              <div className="text-[9px] uppercase font-bold">
                <span className="opacity-60 block text-[7px]">Masa Berlaku</span>
                <span className="text-white">SEUMUR HIDUP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / QR */}
      <div className="absolute bottom-6 right-6 z-10">
        <div className="bg-white p-1.5 rounded-lg shadow-lg border border-white/20">
          <QRCodeSVG value={`https://kari-b.surabaya.go.id/verify/${member.nik}`} size={50} />
        </div>
      </div>

      <div className="absolute bottom-6 left-6 text-[8px] font-black tracking-widest opacity-40 z-10 uppercase">
        KARI-B | SURABAYA MUDA BISA
      </div>
    </div>
    
    {/* Card Reflection Effect */}
    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none rounded-2xl"></div>
  </div>
);

export default function CheckNIKPage() {
  const [nik, setNik] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const performSearch = (searchNik: string) => {
    setLoading(true);
    // Simulate lookup
    setTimeout(() => {
      if (searchNik === '3578012345678901') {
        setResult({
          nama: 'MUHAMMAD RAFI',
          nik: '3578012345678901',
          kecamatan: 'GUBENG',
          kelurahan: 'AIRLANGGA',
          status: 'Aktif',
          foto: "https://picsum.photos/id/64/300/400"
        });
      } else {
        setResult('not_found');
      }
      setLoading(false);
    }, 1000);
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;
    
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 3, // High quality
        backgroundColor: null,
        useCORS: true,
        logging: false
      });
      
      const image = canvas.toDataURL("image/png", 1.0);
      const link = document.createElement('a');
      link.download = `KARI-B_ID_${result.nik}.png`;
      link.href = image;
      link.click();
    } catch (err) {
      console.error('Error downloading card:', err);
      alert('Gagal mengunduh kartu. Silakan coba lagi.');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(nik);
  };

  const handleScanSuccess = (decodedText: string) => {
    // Extract NIK from URL if present, or use the text directly
    // Example URL: https://kari-b.surabaya.go.id/anggota/3578012345678901
    let extractedNik = decodedText;
    if (decodedText.includes('/anggota/')) {
      extractedNik = decodedText.split('/anggota/').pop() || '';
    }
    
    // Clean NIK (only digits, max 16)
    extractedNik = extractedNik.replace(/\D/g, '').substring(0, 16);
    
    if (extractedNik.length === 16) {
      setNik(extractedNik);
      performSearch(extractedNik);
    } else {
      alert('Format QR Code tidak valid atau NIK tidak lengkap.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      {showScanner && (
        <QRScanner 
          onScanSuccess={handleScanSuccess} 
          onClose={() => setShowScanner(false)} 
        />
      )}

      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Cek Keanggotaan</h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Gunakan NIK Anda untuk mengecek status keanggotaan Karang Taruna Kota Surabaya dan dapatkan Digital ID Card resmi.
        </p>
      </div>

      <div className="bg-white p-4 rounded-3xl shadow-xl border border-slate-100 mb-12">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow relative flex items-center">
            <Search className="absolute left-4 text-slate-400" size={24} />
            <input 
              type="text" 
              placeholder="Masukkan 16 Digit NIK Anda..."
              className="w-full pl-14 pr-16 py-5 bg-slate-50 border-none rounded-2xl text-lg font-bold outline-none focus:ring-2 focus:ring-blue-500"
              value={nik}
              maxLength={16}
              onChange={(e) => setNik(e.target.value)}
            />
            <button 
              type="button"
              onClick={() => setShowScanner(true)}
              className="absolute right-4 p-2 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition"
              title="Scan QR Code"
            >
              <QrCode size={24} />
            </button>
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="bg-blue-800 text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-900 transition flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? 'Mencari...' : 'Cek Status'}
          </button>
        </form>
      </div>

      {result === 'not_found' && (
        <div className="bg-rose-50 border border-rose-100 p-8 rounded-3xl text-center">
          <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} />
          </div>
          <h3 className="text-xl font-bold text-rose-900 mb-2">NIK Tidak Terdaftar</h3>
          <p className="text-rose-700 mb-6">Maaf, data NIK yang Anda masukkan belum terdaftar dalam sistem kami.</p>
          <a href="#/daftar" className="inline-flex items-center space-x-2 bg-rose-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-rose-700 transition">
            <span>Daftar Sekarang</span>
          </a>
        </div>
      )}

      {result && result !== 'not_found' && (
        <div className="space-y-12">
          <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-3xl">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                <UserCheck size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900">Anggota Terverifikasi</h3>
                <p className="text-emerald-700 text-sm">Status: <span className="font-bold">{result.status}</span></p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/50 p-4 rounded-xl border border-white">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Nama Lengkap</p>
                <p className="font-bold text-slate-800">{result.nama}</p>
              </div>
              <div className="bg-white/50 p-4 rounded-xl border border-white">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Kecamatan</p>
                <p className="font-bold text-slate-800">{result.kecamatan}</p>
              </div>
              <div className="bg-white/50 p-4 rounded-xl border border-white">
                <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Kelurahan</p>
                <p className="font-bold text-slate-800">{result.kelurahan}</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">ID Digital Resmi Anda</p>
            <DigitalIDCard member={result} cardRef={cardRef} />
            <button 
              onClick={downloadCard}
              className="mt-8 bg-blue-800 text-white px-8 py-4 rounded-xl font-bold inline-flex items-center space-x-2 hover:bg-blue-900 transition shadow-lg"
            >
              <Download size={20} />
              <span>Simpan Kartu (PNG)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
