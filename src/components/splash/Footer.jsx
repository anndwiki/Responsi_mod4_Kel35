// src/components/splash/Footer.jsx
export default function Footer({ fadeOut, fadeIn }) {
  return (
    <div className={`absolute bottom-8 text-center transition-all duration-600 ${!fadeIn ? 'opacity-0' : 'opacity-100'} ${fadeOut ? 'opacity-0' : ''}`}>
      <p className="text-sm text-gray-600">
        Kelompok 35 - PWA Project
      </p>
      <p className="text-xs text-gray-500 mt-1">
        Progressive Web Application
      </p>
    </div>
  );
}