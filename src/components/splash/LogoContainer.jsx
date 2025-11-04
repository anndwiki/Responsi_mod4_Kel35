// src/components/splash/LogoContainer.jsx
import { BookText } from 'lucide-react';

export default function LogoContainer() {
  return (
    <div className="mb-8 transform hover:scale-110 transition-transform duration-300">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full blur-2xl opacity-60 animate-pulse"></div>
        <div className="relative bg-white p-6 rounded-full shadow-2xl">
          <BookText className="w-16 h-16 text-indigo-600" />
        </div>
      </div>
    </div>
  );
}