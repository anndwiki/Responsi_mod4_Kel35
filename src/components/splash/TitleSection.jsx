// src/components/splash/TitleSection.jsx
export default function TitleSection({ fadeIn }) {
  return (
    <div className={`text-center mb-12 transition-all duration-800 delay-200 ${!fadeIn ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-3">
        Catatan Harian
      </h1>
      <p className="text-base sm:text-lg text-gray-600 font-medium">
        Simpan momen berharga setiap harimu
      </p>
    </div>
  );
}