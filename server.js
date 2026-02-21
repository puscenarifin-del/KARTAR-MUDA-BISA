
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// DB Configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'karib_surabaya'
};

// Storage for Files
const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});
const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf|jpg|jpeg|png/;
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype) return cb(null, true);
    cb("Error: File upload only supports PDF/Images");
  }
});

// Middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send({ message: "No token provided" });
  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, decoded) => {
    if (err) return res.status(401).send({ message: "Unauthorized" });
    req.userId = decoded.id;
    next();
  });
};

// Routes - Register Member
app.post('/api/members/register', upload.single('foto'), async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const { nik, nama, tempatLahir, tanggalLahir, alamat, district_id, village_id, noHp } = req.body;
    const foto = req.file ? req.file.filename : null;

    const [result] = await conn.execute(
      'INSERT INTO members (nik, nama, tempat_lahir, tanggal_lahir, alamat, district_id, village_id, no_hp, foto) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [nik, nama, tempatLahir, tanggalLahir, alamat, district_id, village_id, noHp, foto]
    );
    res.status(201).json({ id: result.insertId });
    await conn.end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Routes - Get SK with filtering
app.get('/api/sk', async (req, res) => {
  try {
    const conn = await mysql.createConnection(dbConfig);
    const { tingkat, district_id, village_id } = req.query;
    let query = 'SELECT * FROM sk_kartar WHERE status = "Aktif"';
    let params = [];
    
    if (tingkat) { query += ' AND tingkat = ?'; params.push(tingkat); }
    if (district_id) { query += ' AND district_id = ?'; params.push(district_id); }
    
    const [rows] = await conn.execute(query, params);
    res.json(rows);
    await conn.end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Auto-generate SK Number Logic (Pseudo-code for Controller)
/*
async function generateSKNumber(conn) {
  const currentYear = new Date().getFullYear();
  const [rows] = await conn.execute('SELECT COUNT(*) as total FROM sk_kartar WHERE YEAR(tanggal_terbit) = ?', [currentYear]);
  const nextNum = (rows[0].total + 1).toString().padStart(3, '0');
  const monthRomawi = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][new Date().getMonth()];
  return `${nextNum}/SK/KARTAR-SBY/${monthRomawi}/${currentYear}`;
}
*/

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
