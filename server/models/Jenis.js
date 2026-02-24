const mongoose = require('mongoose');

const JenisSchema = new mongoose.Schema({
    nama_jenis: { 
        type: String, 
        required: [true, 'Nama jenis harus diisi'], 
        unique: true,
        trim: true
    }
}, { 
    timestamps: true 
});

// Perbaikan: Menggunakan mongoose.models.Jenis (tanpa kurung)
module.exports = mongoose.models.Jenis || mongoose.model('Jenis', JenisSchema);