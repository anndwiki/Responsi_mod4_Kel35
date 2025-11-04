// src/components/home/RecentCatatanSection.jsx
import { Calendar, Tag } from 'lucide-react';
import { MoodEmoji } from '../../data/catatan';

export default function RecentCatatanSection({ catatan }) {
  const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        Catatan Terbaru
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catatan.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl">{MoodEmoji[item.mood]}</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  <Tag className="w-3 h-3 mr-1" />
                  {item.kategori}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
                {item.judul}
              </h3>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {item.isi}
              </p>
              
              <div className="flex items-center text-gray-500 text-xs">
                <Calendar className="w-4 h-4 mr-1" />
                {formatTanggal(item.tanggal)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}