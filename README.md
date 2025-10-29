# 🌍 BlaBlaFlower - Multi-Language CMS

Next.js tabanlı, veritabanı destekli, tamamen dinamik çok dilli içerik yönetim sistemi.

## ✨ Özellikler

- 🌐 **Sınırsız Dil Desteği** - Veritabanından dinamik dil yönetimi
- 📝 **Statik Çeviriler** - UI elementleri, butonlar, menüler için
- 📄 **Dinamik İçerikler** - Blog, ürün, sayfa içerikleri için çoklu dil
- ⚡ **Hızlı ve Verimli** - Prisma ORM + PostgreSQL
- 🎨 **Kolay Yönetim** - Kullanıcı dostu admin paneli
- 🔄 **Real-time** - Dil değiştirme anında güncellenir
- 💾 **LocalStorage** - Kullanıcı dil tercihi kaydedilir

## 🛠️ Teknolojiler

- **Framework:** Next.js 16 (App Router)
- **Database:** PostgreSQL (Railway)
- **ORM:** Prisma
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Runtime:** Bun

## 📦 Kurulum

### 1. Projeyi Klonla

```bash
git clone <repo-url>
cd blablaflower
```

### 2. Bağımlılıkları Yükle

```bash
bun install
```

### 3. Environment Variables

`.env` dosyası oluştur:

```env
DATABASE_URL=postgresql://user:password@host:port/database
```

### 4. Database Setup

```bash
# Migration çalıştır (tablolar oluşturulur)
bunx prisma migrate dev --name init

# Seed data ekle (örnek diller ve çeviriler)
bunx prisma db seed

# Prisma Client generate et
bunx prisma generate
```

### 5. Development Server

```bash
bun dev
```

Tarayıcıda aç: [http://localhost:3000](http://localhost:3000)

Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)

## 📊 Database Yapısı

### Tablolar

1. **Language** - Dil tanımları (tr, en, de, vs.)
2. **TranslationKey** - Statik çeviri anahtarları (nav.home, button.submit)
3. **Translation** - Çeviri değerleri (her dil için)
4. **DynamicContent** - Dinamik içerikler (blog, ürün, vs.)
5. **DynamicContentTranslation** - Dinamik içerik çevirileri

### Schema Örneği

```prisma
model Language {
  id         String   @id @default(cuid())
  code       String   @unique // tr, en, de
  name       String   // Türkçe, English
  nativeName String   // Native dilde isim
  flagEmoji  String   @default("🌐")
  isDefault  Boolean  @default(false)
  isActive   Boolean  @default(true)
}
```

## 🎯 Kullanım

### Statik Çeviriler

```tsx
import { useTranslation } from "@/contexts/TranslationContext";

function MyComponent() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("nav.home", "Anasayfa")}</h1>
      <button>{t("button.submit", "Gönder")}</button>
    </div>
  );
}
```

### Dil Değiştirici

```tsx
import LanguageSwitcher from "@/components/LanguageSwitcher";

function Header() {
  return (
    <header>
      <LanguageSwitcher />
    </header>
  );
}
```

### Mevcut Dil Bilgisi

```tsx
const { currentLanguage, languages } = useTranslation();

console.log(currentLanguage.code); // 'tr'
console.log(currentLanguage.name); // 'Türkçe'
console.log(languages); // Tüm aktif diller
```

## 🔧 Admin Panel

### Sayfalar

1. **Dashboard** (`/admin`) - Genel bakış
2. **Diller** (`/admin/languages`) - Dil ekleme/düzenleme/silme
3. **Statik Çeviriler** (`/admin/translations`) - Çeviri yönetimi
4. **Dinamik İçerikler** (`/admin/content`) - İçerik yönetimi (geliştiriliyor)

### Yeni Dil Ekleme

1. Admin panele git → Diller
2. "Yeni Dil Ekle" butonuna tıkla
3. Bilgileri doldur:
   - Dil Kodu: `de`
   - Dil Adı: `Deutsch`
   - Native İsim: `Deutsch`
   - Bayrak Emoji: `🇩🇪`
4. Kaydet

### Yeni Çeviri Ekleme

```typescript
// API üzerinden
POST /api/admin/translations
{
  "key": "welcome.message",
  "category": "ui",
  "description": "Hoşgeldin mesajı",
  "translations": [
    { "languageId": "turkish-id", "value": "Hoş geldiniz" },
    { "languageId": "english-id", "value": "Welcome" }
  ]
}
```

## 📡 API Endpoints

### Public API

- `GET /api/languages` - Aktif dilleri listele
- `GET /api/translations?lang=tr` - Dil çevirilerini getir

### Admin API

- `GET /api/admin/languages` - Tüm dilleri listele
- `POST /api/admin/languages` - Yeni dil ekle
- `PATCH /api/admin/languages/:id` - Dil güncelle
- `DELETE /api/admin/languages/:id` - Dil sil
- `GET /api/admin/translations` - Tüm çevirileri listele
- `POST /api/admin/translations` - Yeni çeviri ekle
- `PATCH /api/admin/translations/:id` - Çeviri güncelle
- `DELETE /api/admin/translations/:id` - Çeviri sil

## 🚀 Production Deploy

### Vercel ile Deploy

1. Vercel'e repository'yi bağla
2. Environment Variables ekle:
   ```
   DATABASE_URL=your-production-database-url
   ```
3. Build settings:
   - Build Command: `bun run build`
   - Install Command: `bun install`
4. Deploy!

### Database Migration

```bash
# Production'da
bunx prisma migrate deploy
bunx prisma db seed
```

## 🎨 Özelleştirme

### Yeni Kategori Ekleme

Translation kategorileri:

- `navigation` - Menü linkleri
- `ui` - Genel UI elementleri
- `form` - Form butonları
- `seo` - SEO meta bilgileri
- `error` - Hata mesajları

### Context Özelleştirme

`src/contexts/TranslationContext.tsx` dosyasında:

- Cache mekanizması ekle
- Fallback dil stratejisi değiştir
- Loading durumu özelleştir

## 📝 Best Practices

1. **Key Naming:** Nokta notasyonu kullan (`category.subcategory.key`)
2. **Fallback:** Her zaman fallback değer belirt
3. **Description:** Çeviri anahtarlarına açıklama ekle
4. **Default Language:** Mutlaka bir default dil belirle
5. **Active Status:** Kullanılmayan dilleri pasif yap

## 🐛 Troubleshooting

### Database Connection Error

```bash
# .env dosyanızı kontrol edin
# DATABASE_URL doğru mu?

# Database'e erişim testi
bunx prisma db pull
```

### Prisma Client Hatası

```bash
# Prisma Client'ı yeniden generate edin
bunx prisma generate
```

### Translation Yüklenmiyor

1. API endpoint'leri çalışıyor mu kontrol edin
2. Browser console'da hata var mı bakın
3. Database'de translations tablosu dolu mu?

## 📚 Daha Fazla Bilgi

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Railway Docs](https://docs.railway.app)

## 🤝 Katkıda Bulunma

1. Fork'layın
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit'leyin (`git commit -m 'Add amazing feature'`)
4. Push'layın (`git push origin feature/amazing`)
5. Pull Request açın

## 📄 License

MIT License

## 👨‍💻 Geliştirici

Developed with ❤️ by "Claude-4.5-Sonnet"

---

**Not:** Bu sistem tamamen veritabanı tabanlıdır. Tüm çeviriler ve diller dinamik olarak yönetilebilir! Tamamı "Claude-4.5-Sonnet" "Cursor" ile yapıldı.
