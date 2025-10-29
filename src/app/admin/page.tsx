import { Card, CardBody } from "@heroui/react";

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">
          Sisteminizin genel durumunu görüntüleyin
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Diller Kartı */}
        <Card className="border-l-4 border-l-primary">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  Aktif Diller
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">-</p>
                <p className="text-xs text-gray-500 mt-1">
                  Veritabanında kayıtlı
                </p>
              </div>
              <div className="text-5xl opacity-20">🌐</div>
            </div>
          </CardBody>
        </Card>

        {/* Çeviriler Kartı */}
        <Card className="border-l-4 border-l-success">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  Statik Çeviriler
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">-</p>
                <p className="text-xs text-gray-500 mt-1">Çeviri anahtarı</p>
              </div>
              <div className="text-5xl opacity-20">📝</div>
            </div>
          </CardBody>
        </Card>

        {/* İçerikler Kartı */}
        <Card className="border-l-4 border-l-secondary">
          <CardBody className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">
                  Dinamik İçerikler
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-2">-</p>
                <p className="text-xs text-gray-500 mt-1">Blog, sayfa vs.</p>
              </div>
              <div className="text-5xl opacity-20">📄</div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Hızlı Başlangıç */}
      <Card>
        <CardBody className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            🚀 Hızlı Başlangıç
          </h3>
          <div className="space-y-4">
            <Step
              number="1"
              title="Dilleri Yönet"
              description="Sisteminizde kullanılacak dilleri ekleyin, düzenleyin"
            />
            <Step
              number="2"
              title="Statik Çevirileri Ekle"
              description="UI elementleri, butonlar, menüler için çevirileri tanımlayın"
            />
            <Step
              number="3"
              title="Dinamik İçerikler Oluştur"
              description="Blog yazıları, ürünler gibi dinamik içerikleri ekleyin"
            />
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-primary/5 transition-colors">
      <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
        {number}
      </div>
      <div>
        <p className="font-semibold text-gray-900">{title}</p>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>
    </div>
  );
}
