import { useState, useEffect } from 'react';
import axios from 'axios';
import Barcode from 'react-barcode';
import { Printer, Delete, Tag } from 'lucide-react';

export default function CetakBarcode() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [selected, setSelected] = useState(null);
  const [berat, setBerat] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resItems = await axios.get('http://localhost:5001/api/items');
        const resJenis = await axios.get('http://localhost:5001/api/jenis');
        setItems(resItems.data);
        setCategories(resJenis.data);
      } catch (err) {
        console.error("Gagal mengambil data:", err);
      }
    };
    fetchData();
  }, []);

  const filteredItems = activeCategory === 'Semua' 
    ? items 
    : items.filter(i => i.jenis_item === activeCategory);

  const handleKeypad = (val) => {
    if (val === 'C') setBerat("");
    else if (val === 'del') setBerat(prev => prev.slice(0, -1));
    else if (berat.length < 6) setBerat(prev => prev + val);
  };

  const handlePrint = () => {
    const labelElement = document.getElementById('label-cetak');
    if (!labelElement) return;

    // Ambil konten HTML dari label preview
    const labelContent = labelElement.innerHTML;
    
    // Buat Iframe tersembunyi untuk proses cetak mandiri
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;

    doc.open();
    doc.write(`
      <html>
        <head>
          <style>
            @page { size: 58mm auto; margin: 0; }
            body { 
              margin: 0; 
              padding: 5mm; 
              font-family: Arial, sans-serif; 
              display: flex; 
              flex-direction: column; 
              align-items: center; 
            }
            .container { width: 48mm; text-align: center; }
            h4 { 
              margin: 0 0 5px 0; 
              font-size: 14px; 
              text-transform: uppercase; 
              border-bottom: 2px solid black; 
              padding-bottom: 5px; 
              width: 100%;
            }
            .barcode-box { margin: 10px 0; }
            .footer { 
              display: flex; 
              justify-content: space-between; 
              font-size: 12px; 
              font-weight: bold; 
              border-top: 2px solid black; 
              padding-top: 5px; 
              width: 100%;
            }
            svg { width: 100% !important; height: auto !important; }
          </style>
        </head>
        <body>
          <div class="container">
            ${labelContent}
          </div>
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
                setTimeout(function() {
                  window.parent.document.body.removeChild(window.frameElement);
                }, 100);
              }, 300);
            };
          </script>
        </body>
      </html>
    `);
    doc.close();
  };

  return (
    <div className="flex flex-col h-screen w-full bg-gray-100 overflow-hidden font-sans">
      
      {/* 1. KATEGORI MENU */}
      <div className="w-full bg-white border-b p-3 flex gap-2 overflow-x-auto scrollbar-hide no-print">
        <button onClick={() => setActiveCategory('Semua')} className={`px-6 py-2 rounded-full font-bold transition-all ${activeCategory === 'Semua' ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>Semua</button>
        {categories.map(cat => (
          <button key={cat._id} onClick={() => setActiveCategory(cat.nama_jenis)} className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all ${activeCategory === cat.nama_jenis ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>{cat.nama_jenis}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 w-full flex-1 overflow-hidden">
        
        {/* 2. DAFTAR ITEM */}
        <div className="lg:col-span-7 h-full p-4 overflow-y-auto bg-gray-200 border-r no-print">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 pb-20">
            {filteredItems.map(item => (
              <div 
                key={item._id}
                onClick={() => setSelected(item)}
                className={`h-40 w-full flex flex-col rounded-xl overflow-hidden cursor-pointer transition-all border-4 ${selected?._id === item._id ? 'border-yellow-400 scale-95 shadow-inner' : 'border-white bg-white shadow-md'}`}
              >
                <div className="h-24 overflow-hidden bg-gray-100">
                  <img src={`http://localhost:5001/uploads/${item.gambar_item}`} className="w-full h-full object-cover" alt={item.nama_item} />
                </div>
                <div className={`flex-1 flex items-center justify-center p-2 text-center ${selected?._id === item._id ? 'bg-yellow-400 text-black' : 'bg-white text-gray-800'}`}>
                  <span className="text-xs font-black uppercase leading-tight">{item.nama_item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. KEYPAD (Posisi Atas) */}
        <div className="lg:col-span-3 h-full flex flex-col p-4 bg-white border-r no-print">
          <div className="w-full flex flex-col h-fit">
            <div className="bg-gray-900 p-4 rounded-xl shadow-2xl mb-4">
              <label className="text-gray-400 text-[10px] font-bold block mb-1 uppercase tracking-wider">Berat (Gram)</label>
              <div className="text-5xl font-mono text-green-400 text-right">{berat || "0"}</div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, 'del'].map((key) => (
                <button key={key} onClick={() => handleKeypad(key)} className={`h-16 text-2xl font-bold rounded-xl active:bg-blue-100 shadow-sm border-b-4 ${key === 'C' ? 'bg-red-500 text-white border-red-700' : key === 'del' ? 'bg-orange-500 text-white border-orange-700' : 'bg-gray-50 text-gray-800 border-gray-300'}`}>
                  {key === 'del' ? <Delete size={24} className="mx-auto"/> : key}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1"></div>
        </div>

        {/* 4. PREVIEW & CETAK (Posisi Atas) */}
        <div className="lg:col-span-2 h-full flex flex-col p-4 bg-gray-50 no-print">
          <div className="w-full flex flex-col h-fit">
            <div className="bg-white p-4 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center min-h-[220px]">
              {selected && berat ? (
                <div id="label-cetak" className="w-full flex flex-col items-center">
                  <h4 className="font-bold text-center text-[10px] border-b-2 border-black w-full mb-2 pb-1 uppercase">{selected.nama_item}</h4>
                  <div className="py-1 barcode-box">
                     <Barcode 
                        value={`20${selected.kode_item.padStart(4,'0')}${berat.padStart(6,'0')}`} 
                        format="EAN13" width={1.2} height={45} fontSize={14} 
                      />
                  </div>
                  <div className="w-full footer flex justify-between font-bold text-[10px] border-t-2 border-black mt-2 pt-1">
                    <span>{(berat/1000).toFixed(3)} Kg</span>
                    <span>ID: {selected.kode_item}</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-300 italic text-xs">Pilih produk & berat</div>
              )}
            </div>
            <button 
              disabled={!selected || !berat}
              onClick={handlePrint} 
              className={`mt-4 py-6 rounded-2xl font-black text-lg flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all ${selected && berat ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-500'}`}
            >
              <Printer size={24}/> CETAK
            </button>
          </div>
          <div className="flex-1"></div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
      `}</style>
    </div>
  );
}