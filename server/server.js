const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Koneksi MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/weight_barcode_db')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Skema Data
const ItemSchema = new mongoose.Schema({
  nama_item: String,
  kode_item: String,
  jenis_item: String,
  gambar_item: String
});
const Item = mongoose.model('Item', ItemSchema);

const JenisSchema = new mongoose.Schema({
  nama_jenis: String
});
const Jenis = mongoose.model('Jenis', JenisSchema);

// Konfigurasi Upload Gambar
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

/** RUTE API UNTUK ITEMS **/

// GET ALL ITEMS
app.get('/api/items', async (req, res) => {
  const items = await Item.find();
  res.json(items);
});

// CREATE ITEM
app.post('/api/items', upload.single('gambar_item'), async (req, res) => {
  try {
    const newItem = new Item({
      ...req.body,
      gambar_item: req.file ? req.file.filename : ""
    });
    await newItem.save();
    res.json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE ITEM (Fitur Baru)
app.put('/api/items/:id', upload.single('gambar_item'), async (req, res) => {
  try {
    const { nama_item, kode_item, jenis_item } = req.body;
    let updateData = { nama_item, kode_item, jenis_item };
    
    if (req.file) {
      updateData.gambar_item = req.file.filename;
    }

    const updatedItem = await Item.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ error: "Gagal update item" });
  }
});

// DELETE ITEM (Fitur Baru)
app.delete('/api/items/:id', async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item berhasil dihapus" });
  } catch (err) {
    res.status(400).json({ error: "Gagal menghapus item" });
  }
});

/** RUTE API UNTUK JENIS **/
app.get('/api/jenis', async (req, res) => {
  const jenis = await Jenis.find();
  res.json(jenis);
});

app.post('/api/jenis', async (req, res) => {
  const newJenis = new Jenis(req.body);
  await newJenis.save();
  res.json(newJenis);
});

app.listen(5001, () => console.log('Server running on port 5001'));