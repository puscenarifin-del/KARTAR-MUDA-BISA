
-- Database: karib_surabaya

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('ADMIN', 'SUPERADMIN') DEFAULT 'ADMIN',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE districts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE villages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  district_id INT,
  name VARCHAR(100) NOT NULL,
  FOREIGN KEY (district_id) REFERENCES districts(id)
);

CREATE TABLE members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nik VARCHAR(16) NOT NULL UNIQUE,
  nama VARCHAR(255) NOT NULL,
  tempat_lahir VARCHAR(100),
  tanggal_lahir DATE,
  alamat TEXT,
  district_id INT,
  village_id INT,
  no_hp VARCHAR(20),
  foto VARCHAR(255),
  status ENUM('Menunggu Verifikasi', 'Aktif', 'Nonaktif') DEFAULT 'Menunggu Verifikasi',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (district_id) REFERENCES districts(id),
  FOREIGN KEY (village_id) REFERENCES villages(id)
);

CREATE TABLE sk_kartar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomor_sk VARCHAR(100) NOT NULL UNIQUE,
  jenis_sk VARCHAR(100),
  tingkat ENUM('Kota', 'Kecamatan', 'Kelurahan'),
  district_id INT,
  village_id INT,
  masa_bakti VARCHAR(50),
  tanggal_terbit DATE,
  file_sk VARCHAR(255),
  status ENUM('Aktif', 'Arsip') DEFAULT 'Aktif',
  qr_validasi VARCHAR(255),
  FOREIGN KEY (district_id) REFERENCES districts(id),
  FOREIGN KEY (village_id) REFERENCES villages(id)
);

CREATE TABLE information (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category ENUM('Lowongan Kerja', 'Kegiatan', 'Program Sosial', 'Pengumuman'),
  title VARCHAR(255),
  content TEXT,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE partners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  type ENUM('Pemkot', 'Bank', 'CSR', 'Swasta', 'Pendidikan'),
  logo VARCHAR(255),
  website VARCHAR(255),
  status BOOLEAN DEFAULT 1
);
