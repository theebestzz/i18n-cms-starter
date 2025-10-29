# 📖 Kullanım Kılavuzu

## 🎯 Hızlı Başlangıç

### 1. İlk Dil Ekleme

```bash
# Seed komutu ile Türkçe ve İngilizce otomatik eklenir
bunx prisma db seed
```

Veya admin panelden manuel ekle:

1. `/admin/languages` sayfasına git
2. "Yeni Dil Ekle" butonu
3. Form doldur ve kaydet

### 2. Çeviri Anahtarı Ekleme

Admin Panel → Statik Çeviriler → "Yeni Çeviri Ekle"

**Örnek:**

- Key: `header.logo_text`
- Category: `ui`
- Description: "Logo yanındaki metin"
- Çeviriler:
  - 🇹🇷 "BlaBlaFlower"
  - 🇬🇧 "BlaBlaFlower"

## 🛠️ Geliştirici Kullanımı

### Component'te Çeviri Kullanma

```tsx
"use client";

import { useTranslation } from "@/contexts/TranslationContext";

export default function MyPage() {
  const { t, currentLanguage } = useTranslation();

  return (
    <div>
      <h1>{t("page.title", "Varsayılan Başlık")}</h1>
      <p>Mevcut Dil: {currentLanguage.name}</p>
    </div>
  );
}
```

### Server Component'te (API'den çek)

```tsx
import { prisma } from "@/lib/prisma";

export default async function ServerPage() {
  const language = await prisma.language.findUnique({
    where: { code: "tr" },
  });

  const translations = await prisma.translation.findMany({
    where: { languageId: language?.id },
    include: { key: true },
  });

  return <div>{/* ... */}</div>;
}
```

### Dil Değiştirme

```tsx
const { setLanguage, languages } = useTranslation()

// Dropdown
<select onChange={(e) => setLanguage(e.target.value)}>
  {languages.map(lang => (
    <option key={lang.code} value={lang.code}>
      {lang.flagEmoji} {lang.name}
    </option>
  ))}
</select>

// Butonlar
languages.map(lang => (
  <button onClick={() => setLanguage(lang.code)}>
    {lang.flagEmoji}
  </button>
))
```

## 🎨 Örnek Senaryolar

### Scenario 1: E-ticaret Sitesi

```tsx
// Ürün Sayfası
function ProductPage() {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("product.title", "Ürünler")}</h1>
      <button>{t("product.add_to_cart", "Sepete Ekle")}</button>
      <button>{t("product.buy_now", "Hemen Al")}</button>
      <p>{t("product.free_shipping", "Ücretsiz Kargo")}</p>
    </div>
  );
}
```

**Admin'den Ekle:**

| Key                   | TR             | EN            |
| --------------------- | -------------- | ------------- |
| product.title         | Ürünler        | Products      |
| product.add_to_cart   | Sepete Ekle    | Add to Cart   |
| product.buy_now       | Hemen Al       | Buy Now       |
| product.free_shipping | Ücretsiz Kargo | Free Shipping |

### Scenario 2: Blog Yazısı (Dinamik İçerik)

```tsx
// Blog detay sayfası
async function BlogPost({ slug }: { slug: string }) {
  const content = await prisma.dynamicContent.findUnique({
    where: { slug },
    include: { translations: true },
  });

  const currentLang = "tr"; // veya context'ten al

  const translation = content?.translations.find(
    (t) => t.language.code === currentLang
  );

  return (
    <article>
      <h1>{translation?.title}</h1>
      <p>{translation?.description}</p>
      <div dangerouslySetInnerHTML={{ __html: translation?.content || "" }} />
    </article>
  );
}
```

### Scenario 3: Form Validation

```tsx
function ContactForm() {
  const { t } = useTranslation();
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!name) {
      newErrors.name = t("form.error.name_required", "İsim gerekli");
    }

    if (!email) {
      newErrors.email = t("form.error.email_required", "Email gerekli");
    }

    setErrors(newErrors);
  };

  return (
    <form>
      <input placeholder={t("form.placeholder.name", "Adınız")} />
      {errors.name && <span>{errors.name}</span>}

      <button>{t("form.submit", "Gönder")}</button>
    </form>
  );
}
```

## 🔥 İleri Seviye

### Custom Hook Oluşturma

```tsx
// hooks/useLocalizedContent.ts
import { useTranslation } from "@/contexts/TranslationContext";

export function useLocalizedContent(contentId: string) {
  const { currentLanguage } = useTranslation();
  const [content, setContent] = useState(null);

  useEffect(() => {
    fetch(`/api/content/${contentId}?lang=${currentLanguage.code}`)
      .then((res) => res.json())
      .then(setContent);
  }, [contentId, currentLanguage]);

  return content;
}

// Kullanımı
function BlogPage() {
  const content = useLocalizedContent("blog-post-1");

  return <div>{content?.title}</div>;
}
```

### SEO Optimizasyonu

```tsx
// app/blog/[slug]/page.tsx
import { Metadata } from "next";

export async function generateMetadata({ params }): Promise<Metadata> {
  const lang = "tr"; // veya cookie'den al

  const content = await prisma.dynamicContent.findUnique({
    where: { slug: params.slug },
    include: {
      translations: {
        where: { language: { code: lang } },
      },
    },
  });

  const translation = content?.translations[0];

  return {
    title: translation?.metaTitle || translation?.title,
    description: translation?.metaDesc || translation?.description,
  };
}
```

### Çeviri Cache Mekanizması

```tsx
// lib/translation-cache.ts
const cache = new Map();

export async function getCachedTranslations(langCode: string) {
  if (cache.has(langCode)) {
    return cache.get(langCode);
  }

  const translations = await fetch(`/api/translations?lang=${langCode}`).then(
    (res) => res.json()
  );

  cache.set(langCode, translations);

  // 5 dakika sonra temizle
  setTimeout(() => cache.delete(langCode), 5 * 60 * 1000);

  return translations;
}
```

## 💡 İpuçları

1. **Namespace Kullan:** `auth.login.title`, `auth.login.subtitle`
2. **Kategorilere Ayır:** `ui`, `navigation`, `form`, `error`, `seo`
3. **Fallback Değer Ver:** Her zaman ikinci parametre
4. **Description Ekle:** Admin'de kolayca bul
5. **Pluralization:** Sayı durumları için ayrı key'ler
   ```
   product.item_singular: "ürün"
   product.item_plural: "ürünler"
   ```

## 🎯 Sık Kullanılan Pattern'ler

### Loading State

```tsx
const { t, isLoading } = useTranslation();

if (isLoading) {
  return <Spinner text={t("ui.loading", "Yükleniyor...")} />;
}
```

### Error Handling

```tsx
try {
  await submitForm();
} catch (error) {
  toast.error(t("error.network", "Bağlantı hatası"));
}
```

### Conditional Text

```tsx
<button>
  {isLoggedIn ? t("auth.logout", "Çıkış Yap") : t("auth.login", "Giriş Yap")}
</button>
```

## 📊 Performance İpuçları

1. **Sadece İhtiyaç Olanları Yükle:** API'de filtering kullan
2. **Cache Kullan:** Context seviyesinde cache
3. **Lazy Load:** Route seviyesinde translations
4. **Index Kullan:** Database'de `@index` ekle
5. **Connection Pool:** Prisma connection limit ayarla

## 🚨 Dikkat Edilmesi Gerekenler

❌ **YAPMAYIN:**

```tsx
// Hard-coded text
<button>Gönder</button>;

// Dynamic key (çalışmaz)
t(`button.${action}`);
```

✅ **YAPIN:**

```tsx
// Translation kullan
<button>{t("button.submit", "Gönder")}</button>;

// Conditional rendering
{
  action === "submit" && t("button.submit");
}
{
  action === "cancel" && t("button.cancel");
}
```

---

Daha fazla soru için: [GitHub Issues](https://github.com/yourusername/blablaflower/issues)
