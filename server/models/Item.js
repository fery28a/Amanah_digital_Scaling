const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
    nama_item: { 
        type: String, 
        required: [true, 'Nama item wajib diisi'] 
    },
    kode_item: { 
        type: String, 
        required: [true, 'Kode item wajib diisi'],
        unique: true, // Ini akan membuat indeks unik otomatis untuk kode_item
        trim: true
    },
    jenis_item: { 
        type: String, 
        required: [true, 'Jenis item wajib diisi'] 
    },
    gambar_item: { 
        type: String,
        default: ''
    }
}, { 
    timestamps: true // Menambahkan createdAt dan updatedAt otomatis
});

module.exports = mongoose.model('Item', ItemSchema);