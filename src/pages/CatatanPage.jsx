// src/pages/CatatanPage.jsx
import { useState } from 'react';
import { DataCatatan } from '../data/catatan';
import FilterSection from '../components/catatan/FilterSection';
import CatatanCard from '../components/catatan/CatatanCard';
import { BookOpen } from 'lucide-react';

export default function CatatanPage() {
  const [activeKategori, setActiveKategori] = useState('Semua');

  const filteredCatatan = activeKategori === 'Semua' 
    ? DataCatatan 
    : DataCatatan.filter(c => c.kategori === activeKategori);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-8">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <div className="flex items-center space-x-3 mb-6">
          <BookOpen className="w-8 h-8 text-indigo-600" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            Semua Catatan
          </h1>
        </div>

        <FilterSection 
          activeKategori={activeKategori} 
          onKategoriChange={setActiveKategori} 
        />

        {filteredCatatan.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Tidak ada catatan ditemukan</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCatatan.map((catatan) => (
              <CatatanCard key={catatan.id} catatan={catatan} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}