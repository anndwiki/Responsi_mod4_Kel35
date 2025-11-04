// src/pages/HomePage.jsx
import { DataCatatan } from '../data/catatan';
import HeroSection from '../components/home/HeroSection';
import StatistikSection from '../components/home/StatistikSection';
import RecentCatatanSection from '../components/home/RecentCatatanSection';

export default function HomePage() {
  const recentCatatan = DataCatatan.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-8">
      <HeroSection />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-12">
        <StatistikSection totalCatatan={DataCatatan.length} />
        <RecentCatatanSection catatan={recentCatatan} />
      </main>
    </div>
  );
}