// src/pages/ProfilePage.jsx
import { User, Mail, Phone, MapPin, Calendar, Award } from 'lucide-react';

export default function ProfilePage() {
  const profileData = {
    nama: "Ananda Dwiki Bayu W",
    nim: "21120123120026",
    kelompok: "35",
    email: "anandadwikibayu@students.undip.ac.id",
    jurusan: "Teknik Komputer",
    angkatan: "2023",
    universitas: "Universitas Diponegoro"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-20 md:pb-8">
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          Profile Pengguna
        </h1>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 h-32 md:h-40"></div>
          
          <div className="relative px-6 md:px-8 pb-8">
            <div className="flex flex-col md:flex-row md:items-end md:space-x-6">
              <div className="relative -mt-16 md:-mt-20 mb-4 md:mb-0">
                <div className="relative -mt-16 md:-mt-20 mb-4 md:mb-0">
  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-2xl ring-4 ring-white bg-gray-200 flex items-center justify-center">
  <img
    src="/images/profile.jpeg"
    alt="Foto Profil"
    className="w-full h-full object-cover"
    onError={(e) => (e.target.style.display = 'none')}
  />
</div>

</div>

              </div>
              
              <div className="flex-1 md:pb-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">
                  {profileData.nama}
                </h2>
                <p className="text-gray-600 mb-2">
                  {profileData.jurusan}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800">
                    <Award className="w-4 h-4 mr-1" />
                    Kelompok {profileData.kelompok}
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                    Angkatan {profileData.angkatan}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <User className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">NIM</p>
                  <p className="font-semibold text-gray-800">{profileData.nim}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Mail className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-semibold text-gray-800 break-all">{profileData.email}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="p-3 bg-pink-100 rounded-lg">
                  <MapPin className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Universitas</p>
                  <p className="font-semibold text-gray-800">{profileData.universitas}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Kelompok</p>
                  <p className="font-semibold text-gray-800">Kelompok {profileData.kelompok}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                Tentang Aplikasi
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Aplikasi Catatan Harian ini dibuat sebagai bagian dari tugas praktikum 
                Progressive Web Application (PWA). Aplikasi ini memungkinkan pengguna untuk 
                menyimpan catatan harian dengan berbagai kategori dan mood, serta dapat 
                diakses secara offline setelah di-install.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}