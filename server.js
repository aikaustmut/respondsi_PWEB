const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let peminjaman = [
  { id: 1, nama: "Budi", buku: "Algoritma dan Pemrograman", tgl_pinjam: "2026-03-10", tgl_kembali: "2026-03-17" },
  { id: 2, nama: "Siti", buku: "Basis Data", tgl_pinjam: "2026-03-11", tgl_kembali: "2026-03-18" }
];

let nextId = 3;


// GET semua data
app.get('/api/peminjaman', (req, res) => {
  res.json({ success: true, data: peminjaman });
});


// GET berdasarkan ID
app.get('/api/peminjaman/:id', (req, res) => {
  const item = peminjaman.find(p => p.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ success: false, message: "Data tidak ditemukan" });

  res.json({ success: true, data: item });
});


// CREATE
app.post('/api/peminjaman', (req, res) => {
  const { nama, buku, tgl_pinjam, tgl_kembali } = req.body;

  if (!nama || !buku || !tgl_pinjam || !tgl_kembali)
    return res.status(400).json({ success: false, message: "Semua field harus diisi" });

  const newItem = { id: nextId++, nama, buku, tgl_pinjam, tgl_kembali };

  peminjaman.push(newItem);

  res.status(201).json({ success: true, data: newItem });
});


// UPDATE
app.put('/api/peminjaman/:id', (req, res) => {
  const idx = peminjaman.findIndex(p => p.id === parseInt(req.params.id));

  if (idx === -1)
    return res.status(404).json({ success: false, message: "Data tidak ditemukan" });

  const { nama, buku, tgl_pinjam, tgl_kembali } = req.body;

  peminjaman[idx] = { ...peminjaman[idx], nama, buku, tgl_pinjam, tgl_kembali };

  res.json({ success: true, data: peminjaman[idx] });
});


// DELETE
app.delete('/api/peminjaman/:id', (req, res) => {
  const idx = peminjaman.findIndex(p => p.id === parseInt(req.params.id));

  if (idx === -1)
    return res.status(404).json({ success: false, message: "Data tidak ditemukan" });

  peminjaman.splice(idx, 1);

  res.json({ success: true, message: "Data berhasil dihapus" });
});


app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});