import { useState } from 'react';
import DataJenis from '../components/DataJenis';
import DataItem from '../components/DataItem';

export default function MasterData() {
  const [activeTab, setActiveTab] = useState('item');

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Master Data</h2>
        <p className="text-gray-500 text-sm">Kelola katalog item dan kategori jenis timbangan Anda.</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-2 border-b border-gray-200 mb-6">
        <button 
          className={`py-2 px-6 rounded-t-lg transition duration-200 font-semibold ${
            activeTab === 'item' 
              ? 'bg-blue-50 border-b-2 border-blue-600 text-blue-600' 
              : 'text-gray-500 hover:bg-gray-50'
          }`}
          onClick={() => setActiveTab('item')}
        >
          Data Item
        </button>
        <button 
          className={`py-2 px-6 rounded-t-lg transition duration-200 font-semibold ${
            activeTab === 'jenis' 
              ? 'bg-blue-50 border-b-2 border-blue-600 text-blue-600' 
              : 'text-gray-500 hover:bg-gray-50'
          }`}
          onClick={() => setActiveTab('jenis')}
        >
          Data Jenis
        </button>
      </div>

      {/* Content Area */}
      <div className="animate-in fade-in duration-500">
        {activeTab === 'item' ? <DataItem /> : <DataJenis />}
      </div>
    </div>
  );
}