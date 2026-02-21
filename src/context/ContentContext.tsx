import React, { createContext, useContext, useState, useEffect } from 'react';
import { InfoPublic, LeaderProfile, Member } from '../../types';

interface ContentContextType {
  infoItems: InfoPublic[];
  setInfoItems: React.Dispatch<React.SetStateAction<InfoPublic[]>>;
  leaders: LeaderProfile[];
  setLeaders: React.Dispatch<React.SetStateAction<LeaderProfile[]>>;
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [infoItems, setInfoItems] = useState<InfoPublic[]>([
    {
      id: '1',
      kategori: 'Kegiatan',
      judul: 'Buletin: Jambore Pemuda Surabaya 2026 Segera Digelar',
      konten: 'Persiapkan diri Anda untuk ajang kreativitas pemuda terbesar di Surabaya. Ribuan pemuda dari 154 kelurahan akan berkumpul untuk berkolaborasi.',
      gambar: 'https://picsum.photos/id/10/800/600',
      tanggal: '2026-02-20'
    },
    {
      id: '2',
      kategori: 'Lowongan Kerja',
      judul: 'Loker: Digital Marketing Specialist - Startup Partner Kartar',
      konten: 'Mitra strategis Karang Taruna membuka kesempatan bagi pemuda berbakat untuk bergabung sebagai Digital Marketing Specialist.',
      gambar: 'https://picsum.photos/id/20/800/600',
      tanggal: '2026-02-18'
    },
    {
      id: '3',
      kategori: 'Program Sosial',
      judul: 'Kartar Peduli: Penyaluran Bantuan Sembako di Semampir',
      konten: 'Aksi nyata pemuda Karang Taruna dalam membantu warga terdampak bencana melalui program Kartar Peduli Lingkungan.',
      gambar: 'https://picsum.photos/id/30/800/600',
      tanggal: '2026-02-15'
    }
  ]);

  const [leaders, setLeaders] = useState<LeaderProfile[]>([
    {
      id: '1',
      nama: 'Fuad Benardi',
      jabatan: 'Ketua Umum',
      foto: 'https://picsum.photos/id/1027/400/400',
      bio: 'Berkomitmen untuk membawa Karang Taruna Surabaya menjadi garda terdepan dalam pemberdayaan pemuda dan pengentasan masalah sosial di Kota Pahlawan.',
    },
    {
      id: '2',
      nama: 'Samsul Arifin',
      jabatan: 'Wakil Ketua I',
      foto: 'https://picsum.photos/id/1005/400/400',
      bio: 'Fokus pada pengembangan organisasi dan penguatan jaringan antar kecamatan untuk memastikan program kerja berjalan selaras.',
    },
    {
      id: '3',
      nama: 'Rina Wijaya',
      jabatan: 'Sekretaris Umum',
      foto: 'https://picsum.photos/id/1011/400/400',
      bio: 'Mengelola administrasi dan tata kelola organisasi secara digital untuk efisiensi dan transparansi KARI-B.',
    }
  ]);

  const [members, setMembers] = useState<Member[]>([
    {
      id: '1',
      nik: '3578012345678901',
      nama: 'MUHAMMAD RAFI',
      tempatLahir: 'Surabaya',
      tanggalLahir: '1998-05-12',
      alamat: 'Jl. Airlangga No. 12',
      kecamatan: 'Gubeng',
      kelurahan: 'Airlangga',
      noHp: '081234567890',
      foto: 'https://picsum.photos/id/64/200/200',
      status: 'Aktif',
      skills: [],
      points: 150,
      createdAt: '2026-01-15'
    }
  ]);

  return (
    <ContentContext.Provider value={{ infoItems, setInfoItems, leaders, setLeaders, members, setMembers }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error('useContent must be used within a ContentProvider');
  return context;
};
