
export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export enum Tingkat {
  KOTA = 'Kota',
  KECAMATAN = 'Kecamatan',
  KELURAHAN = 'Kelurahan'
}

export enum JenisSK {
  PENGURUS_KOTA = 'SK Pengurus Kota',
  PENGURUS_KECAMATAN = 'SK Pengurus Kecamatan',
  PENGURUS_KELURAHAN = 'SK Pengurus Kelurahan',
  PENGANGKATAN = 'SK Pengangkatan',
  PAW = 'SK Pergantian Antar Waktu'
}

export interface Skill {
  id: string;
  name: string;
  category: 'IT' | 'UMKM' | 'Event' | 'Teknis' | 'Seni' | 'Lainnya';
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  organizer: string;
  points: number;
  qrAttendanceCode: string;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
}

export interface Attendance {
  id: string;
  eventId: string;
  memberId: string;
  timestamp: string;
}

export interface ActivityLog {
  id: string;
  adminId: string;
  action: string;
  targetId: string;
  timestamp: string;
  details: string;
}

export interface Member {
  id: string;
  nik: string;
  nama: string;
  tempatLahir: string;
  tanggalLahir: string;
  alamat: string;
  kecamatan: string;
  kelurahan: string;
  noHp: string;
  foto: string;
  status: 'Menunggu Verifikasi' | 'Aktif' | 'Nonaktif';
  skills: string[]; // Array of skill IDs
  points: number;
  createdAt: string;
}

export interface LeaderProfile {
  id: string;
  nama: string;
  jabatan: string;
  foto: string;
  bio: string;
  sosmed?: {
    linkedin?: string;
    email?: string;
    twitter?: string;
  };
}

export interface SKDocument {
  id: string;
  nomorSk: string;
  jenisSk: JenisSK;
  tingkat: Tingkat;
  kecamatan?: string;
  kelurahan?: string;
  masaBakti: string;
  tanggalTerbit: string;
  fileSk: string;
  status: 'Aktif' | 'Arsip';
  qrValidasi: string;
}

export interface Partner {
  id: string;
  nama: string;
  jenis: 'Pemkot' | 'Bank' | 'CSR' | 'Swasta' | 'Pendidikan';
  logo: string;
  website: string;
}

export interface InfoPublic {
  id: string;
  kategori: 'Lowongan Kerja' | 'Kegiatan' | 'Program Sosial' | 'Pengumuman';
  judul: string;
  konten: string;
  gambar: string;
  tanggal: string;
}
