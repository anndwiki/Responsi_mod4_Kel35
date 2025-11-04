// src/components/catatan/FilterSection.jsx
import { KategoriList } from '../../data/catatan';

export default function FilterSection({ activeKategori, onKategoriChange }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Filter Kategori</h3>
      <div className="flex flex-wrap gap-2">
        {KategoriList.map((kategori) => (
          <button
            key={kategori}
            onClick={() => onKategoriChange(kategori)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeKategori === kategori
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {kategori}
          </button>
        ))}
      </div>
    </div>
  );
}