
import React, { useState } from 'react';
import { UserPlus, Upload, ShieldAlert, ArrowRight } from 'lucide-react';
import { SURABAYA_DISTRICTS, getVillages } from '../data/surabaya';
import { LOGO_URL } from '../src/constants';

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    nik: '',
    nama: '',
    tempatLahir: '',
    tanggalLahir: '',
    alamat: '',
    kecamatan: '',
    kelurahan: '',
    noHp: '',
    foto: null as File | null
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={40} />
        </div>
        <h1 className="text-3xl font-bold mb-4">Pendaftaran Berhasil!</h1>
        <p className="text-slate-600 mb-8 leading-relaxed">
          Data Anda telah kami terima dan masuk dalam tahap <strong>Menunggu Verifikasi</strong> oleh Admin Kota. Anda akan dihubungi melalui nomor HP yang terdaftar jika data telah aktif.
        </p>
        <button 
          onClick={() => window.location.href = '#/'}
          className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
        >
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/3 bg-blue-800 p-10 text-white">
          <img 
            src={LOGO_URL} 
            alt="Logo Karang Taruna" 
            className="w-16 h-16 object-contain mb-6"
            referrerPolicy="no-referrer"
          />
          <h2 className="text-2xl font-bold mb-4">Formulir Pendaftaran</h2>
          <p className="text-blue-200 text-sm leading-relaxed mb-8">
            Pastikan NIK dan data diri Anda sesuai dengan KTP asli untuk mempermudah proses verifikasi.
          </p>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-xs font-bold">1</div>
              <p className="text-xs">Isi data lengkap sesuai KTP</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-xs font-bold">2</div>
              <p className="text-xs">Upload foto profil terbaru</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-blue-700 flex items-center justify-center text-xs font-bold">3</div>
              <p className="text-xs">Tunggu verifikasi admin</p>
            </div>
          </div>
        </div>
        
        <div className="md:w-2/3 p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Nomor Induk Kependudukan (NIK)</label>
                <input 
                  type="text" required maxLength={16}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Contoh: 3578xxxxxxxxxxxx"
                  value={formData.nik}
                  onChange={e => setFormData({...formData, nik: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Nama Lengkap</label>
                <input 
                  type="text" required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Sesuai KTP"
                  value={formData.nama}
                  onChange={e => setFormData({...formData, nama: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tempat Lahir</label>
                <input 
                  type="text" required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.tempatLahir}
                  onChange={e => setFormData({...formData, tempatLahir: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Tanggal Lahir</label>
                <input 
                  type="date" required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.tanggalLahir}
                  onChange={e => setFormData({...formData, tanggalLahir: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Alamat Lengkap</label>
              <textarea 
                required rows={3}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.alamat}
                onChange={e => setFormData({...formData, alamat: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Kecamatan</label>
                <select 
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.kecamatan}
                  onChange={e => setFormData({...formData, kecamatan: e.target.value, kelurahan: ''})}
                >
                  <option value="">Pilih Kecamatan</option>
                  {SURABAYA_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Kelurahan</label>
                <select 
                  required
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.kelurahan}
                  onChange={e => setFormData({...formData, kelurahan: e.target.value})}
                  disabled={!formData.kecamatan}
                >
                  <option value="">Pilih Kelurahan</option>
                  {formData.kecamatan && getVillages(formData.kecamatan).map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Foto Profil (Background Merah/Biru)</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-xl hover:border-blue-500 transition cursor-pointer">
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-slate-400" />
                  <div className="flex text-sm text-slate-600">
                    <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" onChange={e => setFormData({...formData, foto: e.target.files?.[0] || null})} />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PNG, JPG, up to 2MB</p>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-blue-900 transition shadow-lg group"
            >
              <span>Kirim Pendaftaran</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
