// src/components/splash/LoadingAnimation.jsx
export default function LoadingAnimation({ fadeIn, progress }) {
  return (
    <div className={`w-full transition-all duration-800 delay-400 ${!fadeIn ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
      <div className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden shadow-inner">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full transition-all duration-300 ease-out shadow-lg"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white opacity-30 animate-shimmer"></div>
        </div>
      </div>
      <p className="text-center text-sm text-gray-600 mt-4 font-medium">
        Memuat... {Math.round(progress)}%
      </p>
    </div>
  );
}