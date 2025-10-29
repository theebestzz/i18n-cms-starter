"use client";

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-900">
          📄 Dinamik İçerikler
        </h2>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          onClick={() => alert("İçerik ekleme formu geliştiriliyor...")}
        >
          + Yeni İçerik Ekle
        </button>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">
          🚧 Dinamik içerik yönetimi geliştiriliyor...
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-bold mb-4">Özellikler</h3>
        <ul className="space-y-2 text-gray-600">
          <li>✅ Blog yazıları yönetimi</li>
          <li>✅ Ürün içerikleri</li>
          <li>✅ Sayfa içerikleri</li>
          <li>✅ Kategori yönetimi</li>
          <li>✅ SEO meta bilgileri</li>
          <li>✅ Her içerik için çoklu dil desteği</li>
        </ul>
      </div>
    </div>
  );
}
