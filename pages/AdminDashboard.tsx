
import React, { useState } from 'react';
import { 
  Users, ShieldCheck, PieChart, Bell, Settings, 
  Search, Download, CheckCircle, XCircle, Filter,
  MoreVertical, Eye, Edit, Trash2, Check, History,
  Calendar as CalendarIcon, ClipboardList, Newspaper, Plus
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Member, SKDocument, JenisSK, Tingkat, ActivityLog, InfoPublic, LeaderProfile } from '../types';

import { useContent } from '../src/context/ContentContext';
import { LOGO_URL } from '../src/constants';

const chartData = [
  { name: 'Gubeng', members: 400 },
  { name: 'Wonokromo', members: 300 },
  { name: 'Rungkut', members: 200 },
  { name: 'Mulyorejo', members: 278 },
  { name: 'Tandes', members: 189 },
];

type AdminView = 'overview' | 'members' | 'verification' | 'sk' | 'info' | 'leadership' | 'logs' | 'settings';

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState<AdminView>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const { infoItems, setInfoItems, leaders, setLeaders, members, setMembers } = useContent();

  // Mock Activity Logs
  const [logs] = useState<ActivityLog[]>([
    {
      id: 'L1',
      adminId: 'ADM-01',
      action: 'VERIFY_MEMBER',
      targetId: '3578012345678901',
      timestamp: '2026-02-21T10:30:00',
      details: 'Verifikasi anggota Muhammad Rafi berhasil.'
    },
    {
      id: 'L2',
      adminId: 'ADM-01',
      action: 'CREATE_SK',
      targetId: 'SK-001',
      timestamp: '2026-02-21T09:15:00',
      details: 'Penerbitan SK Pengurus Kota periode 2026-2031.'
    }
  ]);

  // Modal States
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [editingInfo, setEditingInfo] = useState<Partial<InfoPublic> | null>(null);

  const [isLeaderModalOpen, setIsLeaderModalOpen] = useState(false);
  const [editingLeader, setEditingLeader] = useState<Partial<LeaderProfile> | null>(null);

  const handleSaveLeader = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLeader) return;

    if (editingLeader.id) {
      setLeaders(prev => prev.map(l => l.id === editingLeader.id ? (editingLeader as LeaderProfile) : l));
    } else {
      const newLeader = {
        ...editingLeader,
        id: Math.random().toString(36).substr(2, 9)
      } as LeaderProfile;
      setLeaders(prev => [...prev, newLeader]);
    }
    setIsLeaderModalOpen(false);
    setEditingLeader(null);
  };

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingInfo) return;

    if (editingInfo.id) {
      // Update
      setInfoItems(prev => prev.map(item => item.id === editingInfo.id ? (editingInfo as InfoPublic) : item));
    } else {
      // Create
      const newItem = {
        ...editingInfo,
        id: Math.random().toString(36).substr(2, 9),
        tanggal: new Date().toISOString().split('T')[0]
      } as InfoPublic;
      setInfoItems(prev => [newItem, ...prev]);
    }
    setIsInfoModalOpen(false);
    setEditingInfo(null);
  };

  const handleDeleteInfo = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus informasi ini?')) {
      setInfoItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleVerifyMember = (id: string) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, status: 'Aktif' } : m));
  };

  const handleDeleteMember = (id: string) => {
    if (window.confirm('Hapus anggota ini?')) {
      setMembers(prev => prev.filter(m => m.id !== id));
    }
  };

  const renderOverview = () => (
    <>
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Statistik Anggota</h1>
          <p className="text-slate-500 text-sm">Update terakhir: {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
        <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 hover:bg-emerald-700 transition">
          <Download size={18} />
          <span>Export Excel</span>
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Total Anggota</p>
          <h3 className="text-3xl font-bold text-blue-900">12.450</h3>
          <p className="text-[10px] text-emerald-500 font-bold mt-2">+12% Bulan ini</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Aktif</p>
          <h3 className="text-3xl font-bold text-emerald-600">11.200</h3>
          <p className="text-[10px] text-slate-400 mt-2">90% dari total</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase mb-1">Pending</p>
          <h3 className="text-3xl font-bold text-amber-500">1.250</h3>
          <p className="text-[10px] text-slate-400 mt-2">Perlu verifikasi segera</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase mb-1">SK Terbit</p>
          <h3 className="text-3xl font-bold text-purple-600">342</h3>
          <p className="text-[10px] text-slate-400 mt-2">Bulan ini: 12 SK</p>
        </div>
      </div>

      {/* Chart & Table Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-800 mb-6">Pertumbuhan Anggota per Kecamatan (Top 5)</h4>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
                <YAxis fontSize={12} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="members" fill="#1e40af" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h4 className="font-bold text-slate-800 mb-6">Aktivitas Terkini</h4>
          <div className="space-y-6">
            {[
              { user: 'Samsul Arifin', action: 'Mendaftar Anggota Baru', time: '5m ago', color: 'bg-blue-100 text-blue-600' },
              { user: 'Admin Kota', action: 'Menerbitkan SK 042/SK/...', time: '1h ago', color: 'bg-purple-100 text-purple-600' },
              { user: 'Budi Santoso', action: 'Update Profil Anggota', time: '3h ago', color: 'bg-amber-100 text-amber-600' },
            ].map((item, idx) => (
              <div key={idx} className="flex space-x-3 items-start">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px] ${item.color}`}>
                  {item.user[0]}
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-bold text-slate-800 leading-none mb-1">{item.user}</p>
                  <p className="text-xs text-slate-500">{item.action}</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-2 text-xs font-bold text-blue-600 border border-blue-100 rounded-lg hover:bg-blue-50 transition">
            Lihat Semua Aktivitas
          </button>
        </div>
      </div>
    </>
  );

  const renderMembers = (statusFilter?: string) => {
    const filteredMembers = members.filter(m => {
      const matchesSearch = m.nama.toLowerCase().includes(searchQuery.toLowerCase()) || m.nik.includes(searchQuery);
      const matchesStatus = statusFilter ? m.status === statusFilter : true;
      return matchesSearch && matchesStatus;
    });

    return (
      <div className="space-y-6">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{statusFilter === 'Menunggu Verifikasi' ? 'Verifikasi Anggota' : 'Kelola Anggota'}</h1>
            <p className="text-slate-500 text-sm">Total {filteredMembers.length} data ditemukan</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Cari Nama atau NIK..."
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 transition">
              <Filter size={18} />
            </button>
          </div>
        </header>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Anggota</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">NIK</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Wilayah</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img src={member.foto} alt={member.nama} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <p className="font-bold text-slate-800 text-sm">{member.nama}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{new Date(member.createdAt).toLocaleDateString('id-ID')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-slate-600">{member.nik}</td>
                  <td className="px-6 py-4">
                    <p className="text-xs font-bold text-slate-700">{member.kecamatan}</p>
                    <p className="text-[10px] text-slate-400">{member.kelurahan}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      member.status === 'Aktif' ? 'bg-emerald-50 text-emerald-600' : 
                      member.status === 'Menunggu Verifikasi' ? 'bg-amber-50 text-amber-600' : 
                      'bg-slate-50 text-slate-600'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {member.status === 'Menunggu Verifikasi' ? (
                        <>
                          <button 
                            onClick={() => handleVerifyMember(member.id)}
                            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition" 
                            title="Verifikasi"
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteMember(member.id)}
                            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition" 
                            title="Tolak"
                          >
                            <XCircle size={18} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button className="p-2 text-slate-400 hover:text-blue-600 transition">
                            <Eye size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-amber-600 transition">
                            <Edit size={18} />
                          </button>
                          <button 
                            onClick={() => handleDeleteMember(member.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderInfo = () => (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Informasi & Buletin</h1>
          <p className="text-slate-500 text-sm">Publikasikan kegiatan, lowongan kerja, dan aksi sosial</p>
        </div>
        <button 
          onClick={() => {
            setEditingInfo({ kategori: 'Kegiatan', judul: '', konten: '', gambar: 'https://picsum.photos/id/10/800/600' });
            setIsInfoModalOpen(true);
          }}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Tambah Informasi</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {infoItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group">
            <div className="h-32 relative">
              <img src={item.gambar} alt={item.judul} className="w-full h-full object-cover" />
              <div className="absolute top-2 left-2">
                <span className="px-2 py-0.5 bg-blue-600 text-white text-[8px] font-black uppercase rounded-full">
                  {item.kategori}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-slate-800 text-sm mb-1 line-clamp-1">{item.judul}</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase mb-3">{new Date(item.tanggal).toLocaleDateString('id-ID')}</p>
              <div className="flex items-center justify-end space-x-2">
                <button 
                  onClick={() => {
                    setEditingInfo(item);
                    setIsInfoModalOpen(true);
                  }}
                  className="p-2 text-slate-400 hover:text-blue-600 transition"
                >
                  <Edit size={16} />
                </button>
                <button 
                  onClick={() => handleDeleteInfo(item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLogs = () => (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Log Aktivitas Admin</h1>
        <p className="text-slate-500 text-sm">Audit trail seluruh aksi administratif dalam sistem</p>
      </header>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Waktu</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Admin</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Aksi</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Detail</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4 text-xs text-slate-500">
                  {new Date(log.timestamp).toLocaleString('id-ID')}
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-800">{log.adminId}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-[10px] font-bold uppercase">
                    {log.action}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderLeadership = () => (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kelola Struktur Kepengurusan</h1>
          <p className="text-slate-500 text-sm">Update profil pimpinan dan ketua bidang</p>
        </div>
        <button 
          onClick={() => {
            setEditingLeader({ nama: '', jabatan: '', bio: '', foto: 'https://picsum.photos/id/1027/400/400' });
            setIsLeaderModalOpen(true);
          }}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center space-x-2 hover:bg-blue-700 transition"
        >
          <Plus size={18} />
          <span>Tambah Pengurus</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leaders.map((leader) => (
          <div key={leader.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group">
            <div className="h-48 relative">
              <img src={leader.foto} alt={leader.nama} className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h4 className="font-bold text-slate-800 text-lg mb-1">{leader.nama}</h4>
              <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-4">{leader.jabatan}</p>
              <p className="text-slate-500 text-xs line-clamp-2 mb-6 leading-relaxed">{leader.bio}</p>
              <div className="flex items-center justify-end space-x-2">
                <button 
                  onClick={() => {
                    setEditingLeader(leader);
                    setIsLeaderModalOpen(true);
                  }}
                  className="p-2 text-slate-400 hover:text-blue-600 transition"
                >
                  <Edit size={18} />
                </button>
                <button 
                  onClick={() => {
                    if (window.confirm('Hapus pengurus ini?')) {
                      setLeaders(prev => prev.filter(l => l.id !== leader.id));
                    }
                  }}
                  className="p-2 text-slate-400 hover:text-rose-600 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:block shrink-0">
        <div className="p-6 border-b border-slate-100 flex items-center space-x-3">
          <img 
            src={LOGO_URL} 
            alt="Logo Karang Taruna" 
            className="w-10 h-10 object-contain"
            referrerPolicy="no-referrer"
          />
          <span className="font-bold text-slate-800">Admin Panel</span>
        </div>
        <nav className="p-4 space-y-2">
          <button 
            onClick={() => setActiveView('overview')}
            className={`w-full p-3 rounded-lg flex items-center space-x-3 font-bold text-sm transition ${activeView === 'overview' ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <PieChart size={18} />
            <span>Overview</span>
          </button>
          {[
            { id: 'members', label: 'Kelola Anggota', icon: Users },
            { id: 'verification', label: 'Verifikasi', icon: CheckCircle },
            { id: 'sk', label: 'Platform Ekosistem', icon: ShieldCheck },
            { id: 'info', label: 'Informasi Publik', icon: Newspaper },
            { id: 'leadership', label: 'Struktur Organisasi', icon: Users },
            { id: 'logs', label: 'Log Aktivitas', icon: History },
            { id: 'settings', label: 'Pengaturan', icon: Settings },
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveView(item.id as AdminView)}
              className={`w-full p-3 rounded-lg flex items-center space-x-3 font-medium text-sm transition ${activeView === item.id ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        {activeView === 'overview' && renderOverview()}
        {activeView === 'members' && renderMembers()}
        {activeView === 'verification' && renderMembers('Menunggu Verifikasi')}
        {activeView === 'info' && renderInfo()}
        {activeView === 'leadership' && renderLeadership()}
        {activeView === 'logs' && renderLogs()}
        {(activeView === 'sk' || activeView === 'settings') && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <Settings size={64} className="mb-4 opacity-20" />
            <h2 className="text-xl font-bold">Modul Sedang Dikembangkan</h2>
            <p>Fitur ini akan segera tersedia pada update berikutnya.</p>
          </div>
        )}
      </main>

      {/* Info Edit Modal */}
      {isInfoModalOpen && editingInfo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-slate-900">
                  {editingInfo.id ? 'Edit Informasi' : 'Tambah Informasi Baru'}
                </h3>
                <button 
                  onClick={() => setIsInfoModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 transition"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <form onSubmit={handleSaveInfo} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Kategori</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    value={editingInfo.kategori}
                    onChange={(e) => setEditingInfo({ ...editingInfo, kategori: e.target.value as any })}
                  >
                    <option value="Kegiatan">Kegiatan</option>
                    <option value="Lowongan Kerja">Lowongan Kerja</option>
                    <option value="Program Sosial">Program Sosial</option>
                    <option value="Pengumuman">Pengumuman</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Judul</label>
                  <input 
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Masukkan judul informasi..."
                    value={editingInfo.judul}
                    onChange={(e) => setEditingInfo({ ...editingInfo, judul: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Konten</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Masukkan isi konten..."
                    value={editingInfo.konten}
                    onChange={(e) => setEditingInfo({ ...editingInfo, konten: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">URL Gambar (Opsional)</label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://picsum.photos/..."
                    value={editingInfo.gambar}
                    onChange={(e) => setEditingInfo({ ...editingInfo, gambar: e.target.value })}
                  />
                </div>

                <div className="pt-4 flex space-x-3">
                  <button 
                    type="button"
                    onClick={() => setIsInfoModalOpen(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Leader Edit Modal */}
      {isLeaderModalOpen && editingLeader && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] max-w-lg w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-slate-900">
                  {editingLeader.id ? 'Edit Pengurus' : 'Tambah Pengurus Baru'}
                </h3>
                <button 
                  onClick={() => setIsLeaderModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 transition"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <form onSubmit={handleSaveLeader} className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Nama Lengkap</label>
                  <input 
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Masukkan nama lengkap..."
                    value={editingLeader.nama}
                    onChange={(e) => setEditingLeader({ ...editingLeader, nama: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Jabatan</label>
                  <input 
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Contoh: Ketua Umum, Sekretaris..."
                    value={editingLeader.jabatan}
                    onChange={(e) => setEditingLeader({ ...editingLeader, jabatan: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Bio / Keterangan</label>
                  <textarea 
                    required
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="Masukkan keterangan profil..."
                    value={editingLeader.bio}
                    onChange={(e) => setEditingLeader({ ...editingLeader, bio: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">URL Foto</label>
                  <input 
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://picsum.photos/..."
                    value={editingLeader.foto}
                    onChange={(e) => setEditingLeader({ ...editingLeader, foto: e.target.value })}
                  />
                </div>

                <div className="pt-4 flex space-x-3">
                  <button 
                    type="button"
                    onClick={() => setIsLeaderModalOpen(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm hover:bg-slate-200 transition"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-200"
                  >
                    Simpan Pengurus
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
