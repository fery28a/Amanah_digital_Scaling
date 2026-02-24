import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit2, Trash2, Plus, X, Image as ImageIcon } from 'lucide-react';

const DataItem = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formData, setFormData] = useState({
    nama_item: '',
    kode_item: '',
    jenis_item: '',
    gambar_item: null
  });

  const fetchData = async () => {
    try {
      const resItems = await axios.get('http://localhost:5001/api/items');
      const resJenis = await axios.get('http://localhost:5001/api/jenis');
      setItems(resItems.data);
      setCategories(resJenis.data);
    } catch (err) {
      console.error("Gagal mengambil data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, gambar_item: e.target.files[0] });
  };

  const resetForm = () => {
    setFormData({ nama_item: '', kode_item: '', jenis_item: '', gambar_item: null });
    setEditingId(null);
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('nama_item', formData.nama_item);
    data.append('kode_item', formData.kode_item);
    data.append('jenis_item', formData.jenis_item);
    if (formData.gambar_item) {
      data.append('gambar_item', formData.gambar_item);
    }

    try {
      if (editingId) {
        await axios.put(`http://localhost:5001/api/items/${editingId}`, data);
      } else {
        await axios.post('http://localhost:5001/api/items', data);
      }
      fetchData();
      resetForm();
    } catch (err) {
      alert("Gagal menyimpan data");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setFormData({
      nama_item: item.nama_item,
      kode_item: item.kode_item,
      jenis_item: item.jenis_item,
      gambar_item: null
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus item ini?")) {
      try {
        await axios.delete(`http://localhost:5001/api/items/${id}`);
        fetchData();
      } catch (err) {
        alert("Gagal menghapus data");
      }
    }
  };

  return (
    <div className="p-6 bg-gray-50 h-screen flex flex-col overflow-hidden">
      {/* HEADER TETAP DI ATAS */}
      <div className="flex justify-between items-center mb-6 no-print">
        <div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">DATA MASTER ITEM</h2>
          <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">UD. AMANAH - Inventory</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg hover:bg-blue-700 transition-all active:scale-95 font-bold">
          <Plus size={20}/> TAMBAH PRODUK
        </button>
      </div>

      {/* MODAL (Tetap sama) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-5 bg-blue-600 text-white flex justify-between items-center">
              <h3 className="font-bold text-lg">{editingId ? '🛠 Edit Produk' : '✨ Tambah Produk'}</h3>
              <button onClick={resetForm} className="hover:rotate-90 transition-all p-1 bg-white/20 rounded-full"><X size={20}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <input required name="nama_item" value={formData.nama_item} onChange={handleInputChange} className="w-full border-2 p-3 rounded-2xl outline-none focus:border-blue-500 transition-all font-bold" placeholder="Nama Barang" />
              <div className="grid grid-cols-2 gap-4">
                 <input required name="kode_item" value={formData.kode_item} onChange={handleInputChange} className="w-full border-2 p-3 rounded-2xl outline-none focus:border-blue-500 font-mono font-bold text-blue-600" placeholder="Kode (4 digit)" maxLength="4" />
                 <select required name="jenis_item" value={formData.jenis_item} onChange={handleInputChange} className="w-full border-2 p-3 rounded-2xl outline-none focus:border-blue-500 font-bold">
                   <option value="">-- Kategori --</option>
                   {categories.map(c => <option key={c._id} value={c.nama_jenis}>{c.nama_jenis}</option>)}
                 </select>
              </div>
              <div className="border-2 border-dashed border-gray-300 p-6 rounded-2xl text-center bg-gray-50">
                <label className="text-xs text-gray-500 block mb-3 font-bold uppercase tracking-widest">Upload Foto Produk</label>
                <input type="file" onChange={handleFileChange} className="w-full text-xs" accept="image/*" />
              </div>
              <button type="submit" className="w-full bg-green-600 text-white py-4 rounded-2xl font-black shadow-lg hover:bg-green-700 transition-all active:scale-95">
                {editingId ? 'UPDATE DATA' : 'SIMPAN DATA'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* KONTEN TABEL DENGAN FITUR SCROLL */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 flex-1 flex flex-col overflow-hidden">
        {/* Kontainer Scrollable */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent p-2">
          <table className="w-full border-collapse">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="text-left text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] border-b">
                <th className="p-5">Visual</th>
                <th className="p-5">Nama Barang</th>
                <th className="p-5">Kode ID</th>
                <th className="p-5">Kategori</th>
                <th className="p-5 text-center">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {items.map((item) => (
                <tr key={item._id} className="hover:bg-blue-50/40 transition-colors group">
                  <td className="p-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-4 border-white shadow-md transform group-hover:rotate-3 transition-transform">
                      {item.gambar_item ? (
                        <img src={`http://localhost:5001/uploads/${item.gambar_item}`} className="w-full h-full object-cover" alt="img" />
                      ) : (
                        <div className="bg-gray-100 w-full h-full flex items-center justify-center text-gray-300"><ImageIcon size={24}/></div>
                      )}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-black text-gray-800 text-lg uppercase leading-none">{item.nama_item}</div>
                    <div className="text-[10px] text-gray-400 mt-1 font-bold">READY STOCK</div>
                  </td>
                  <td className="p-4 font-mono text-blue-600 font-black text-lg tracking-widest">{item.kode_item}</td>
                  <td className="p-4">
                    <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-blue-200">{item.jenis_item}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex justify-center gap-3">
                      <button onClick={() => handleEdit(item)} className="p-3 bg-yellow-400 text-yellow-900 rounded-2xl shadow-md hover:bg-yellow-500 transition-all hover:-translate-y-1"><Edit2 size={18}/></button>
                      <button onClick={() => handleDelete(item._id)} className="p-3 bg-red-500 text-white rounded-2xl shadow-md hover:bg-red-600 transition-all hover:-translate-y-1"><Trash2 size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-gray-300">
               <ImageIcon size={64} className="opacity-10 mb-4" />
               <p className="font-bold uppercase tracking-widest text-sm italic">Belum Ada Data Produk</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataItem;