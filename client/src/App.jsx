import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import DataJenis from './components/DataJenis';
import DataItem from './components/DataItem';
import CetakBarcode from './pages/CetakBarcode';
import { LayoutGrid, Package, Printer } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  
  const linkClass = (path) => `
    flex items-center gap-2 px-6 py-4 font-bold transition-all text-sm
    ${location.pathname === path 
      ? 'bg-blue-900 text-white border-b-4 border-yellow-400' 
      : 'text-blue-100 hover:bg-blue-700'}
  `;

  return (
    <nav className="flex items-center justify-between w-full bg-blue-800 shadow-xl no-print">
      {/* JUDUL DI SEBELAH KIRI */}
      <div className="px-8 flex flex-col">
        <span className="text-white font-black text-2xl tracking-tighter">UD. AMANAH</span>
        <span className="text-blue-300 text-[10px] font-bold tracking-[0.2em] uppercase">Digital Scaling System</span>
      </div>

      {/* MENU NAVIGASI DI SEBELAH KANAN */}
      <div className="flex items-center h-full">
        <Link to="/" className={linkClass('/')}>
          <Printer size={18} />
          <span>CETAK BARCODE</span>
        </Link>
        <Link to="/item" className={linkClass('/item')}>
          <Package size={18} />
          <span>MASTER ITEM</span>
        </Link>
        <Link to="/jenis" className={linkClass('/jenis')}>
          <LayoutGrid size={18} />
          <span>MASTER JENIS</span>
        </Link>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="h-screen w-full flex flex-col bg-gray-100 m-0 p-0 overflow-hidden font-sans">
        
        <Navbar />

        <main className="flex-1 w-full overflow-hidden m-0 p-0">
          <Routes>
            <Route path="/" element={<CetakBarcode />} />
            <Route path="/item" element={<DataItem />} />
            <Route path="/jenis" element={<DataJenis />} />
          </Routes>
        </main>

        <style dangerouslySetInnerHTML={{ __html: `
          body { margin: 0 !important; padding: 0 !important; overflow: hidden; font-family: 'Inter', sans-serif; }
          #root { width: 100%; height: 100vh; }
          
          @media print {
            .no-print { display: none !important; }
          }
          
          ::-webkit-scrollbar { width: 6px; height: 6px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
          ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        `}} />
      </div>
    </Router>
  );
}

export default App;