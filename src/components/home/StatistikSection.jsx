// src/components/home/StatistikSection.jsx
import { BookOpen, Calendar, TrendingUp } from 'lucide-react';

export default function StatistikSection({ totalCatatan }) {
  const stats = [
    {
      icon: BookOpen,
      label: 'Total Catatan',
      value: totalCatatan,
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: Calendar,
      label: 'Hari Ini',
      value: '1 catatan',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: TrendingUp,
      label: 'Streak',
      value: '7 hari',
      color: 'from-green-500 to-emerald-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6"
          >
            <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${stat.color} mb-4`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}