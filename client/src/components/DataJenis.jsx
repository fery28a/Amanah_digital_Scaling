import { useState, useEffect } from 'react';
import axios from 'axios';
import { Edit2, Trash2 } from 'lucide-react';

export default function DataJenis() {
  const [namaJenis, setNamaJenis] = useState('');
  const [listJenis, setListJenis] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchJenis = async () => {
    const res = await axios.get('http://localhost:5001/api/jenis');
    setListJenis(res.data);
  };

  useEffect(() => { fetchJenis(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5001/api/jenis/${editingId}`, { nama_jenis: namaJenis });
        setEditingId(null);
      } else {
        await axios.post('http://localhost:5001/api/jenis', { nama_jenis: namaJenis });
      }
      setNamaJenis('');
      fetchJenis();
    } catch (err) { alert("Gagal!"); }
  };

  const deleteJenis = async (id) => {
    if (confirm("Hapus kategori ini?")) {
      await axios.delete(`http://localhost:5001/api/jenis/${id}`);
      fetchJenis();
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2 bg-blue-50 p-4 rounded-lg border border-blue-200">
        <input 
          type="text" className="flex-1 border p-2 rounded" placeholder="Nama Kategori"
          value={namaJenis} onChange={(e) => setNamaJenis(e.target.value)} required
        />
        <button className={`px-6 py-2 rounded text-white font-bold ${editingId ? 'bg-orange-500' : 'bg-blue-600'}`}>
          {editingId ? 'Update' : 'Simpan'}
        </button>
      </form>
      <div className="bg-white rounded-lg border">
        {listJenis.map(j => (
          <div key={j._id} className="flex justify-between items-center p-3 border-b last:border-0 hover:bg-gray-50">
            <span className="font-semibold">{j.nama_jenis}</span>
            <div className="flex gap-2">
              <button onClick={() => { setEditingId(j._id); setNamaJenis(j.nama_jenis); }} className="p-2 text-blue-600"><Edit2 size={18}/></button>
              <button onClick={() => deleteJenis(j._id)} className="p-2 text-red-600"><Trash2 size={18}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}