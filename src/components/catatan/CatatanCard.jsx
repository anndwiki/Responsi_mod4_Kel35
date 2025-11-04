// src/components/catatan/CatatanCard.jsx
import { Calendar, Tag } from 'lucide-react';
import { MoodEmoji } from '../../data/catatan';

export default function CatatanCard({ catatan }) {
  const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-4xl">{MoodEmoji[catatan.mood]}</span>
            <div>
              <h3 className="text-xl font-bold text-gray-800">
                {catatan.judul}
              </h3>
              <div className="flex items-center text-gray-500 text-sm mt-1">
                <Calendar className="w-4 h-4 mr-1" />
                {formatTanggal(catatan.tanggal)}
              </div>
            </div>
          </div>
          
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            <Tag className="w-3 h-3 mr-1" />
            {catatan.kategori}
          </span>
        </div>
        
        <p className="text-gray-700 leading-relaxed">
          {catatan.isi}
        </p>
      </div>
    </div>
  );
}