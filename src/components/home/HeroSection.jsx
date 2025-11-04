// src/components/home/HeroSection.jsx
import { BookText, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <div className="flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 mr-2 animate-pulse" />
          <BookText className="w-12 h-12" />
          <Sparkles className="w-8 h-8 ml-2 animate-pulse" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Catatan Harian
        </h1>
        
        <p className="text-lg md:text-xl text-center text-white/90 mb-2">
          {currentDate}
        </p>
        
        <p className="text-center text-white/80 max-w-2xl mx-auto">
          Simpan momen berharga setiap harimu. Tulis, kenang, dan refleksikan pengalaman hidupmu.
        </p>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}