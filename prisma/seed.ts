import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seed başlıyor...");

  // ============================================
  // DİLLER OLUŞTUR
  // ============================================
  const turkish = await prisma.language.upsert({
    where: { code: "tr" },
    update: {},
    create: {
      code: "tr",
      name: "Türkçe",
      nativeName: "Türkçe",
      flagEmoji: "🇹🇷",
      isDefault: true,
      isActive: true,
      sortOrder: 1,
    },
  });

  const english = await prisma.language.upsert({
    where: { code: "en" },
    update: {
      name: "English",
      nativeName: "English",
      flagEmoji: "🇬🇧",
    },
    create: {
      code: "en",
      name: "English",
      nativeName: "English",
      flagEmoji: "🇬🇧",
      isDefault: false,
      isActive: true,
      sortOrder: 2,
    },
  });

  console.log("✅ Diller oluşturuldu:", { turkish, english });

  // ============================================
  // STATİK ÇEVİRİ ANAHTARLARI
  // ============================================
  const translationKeys = [
    // Navigation
    { key: "nav.home", category: "navigation", description: "Anasayfa linki" },
    {
      key: "nav.about",
      category: "navigation",
      description: "Hakkımızda linki",
    },
    {
      key: "nav.contact",
      category: "navigation",
      description: "İletişim linki",
    },
    { key: "nav.blog", category: "navigation", description: "Blog linki" },

    // UI Elements
    { key: "ui.welcome", category: "ui", description: "Hoşgeldin mesajı" },
    { key: "ui.loading", category: "ui", description: "Yükleniyor mesajı" },
    { key: "ui.error", category: "ui", description: "Hata mesajı" },

    // Buttons
    { key: "button.submit", category: "form", description: "Gönder butonu" },
    { key: "button.cancel", category: "form", description: "İptal butonu" },
    { key: "button.save", category: "form", description: "Kaydet butonu" },
    { key: "button.delete", category: "form", description: "Sil butonu" },
    { key: "button.edit", category: "form", description: "Düzenle butonu" },

    // SEO
    { key: "seo.home.title", category: "seo", description: "Anasayfa başlık" },
    {
      key: "seo.home.description",
      category: "seo",
      description: "Anasayfa açıklama",
    },
  ];

  for (const keyData of translationKeys) {
    await prisma.translationKey.upsert({
      where: { key: keyData.key },
      update: {},
      create: keyData,
    });
  }

  console.log("✅ Çeviri anahtarları oluşturuldu");

  // ============================================
  // ÇEVİRİLER (Türkçe)
  // ============================================
  const turkishTranslations = [
    { key: "nav.home", value: "Anasayfa" },
    { key: "nav.about", value: "Hakkımızda" },
    { key: "nav.contact", value: "İletişim" },
    { key: "nav.blog", value: "Blog" },
    { key: "ui.welcome", value: "Hoş Geldiniz!" },
    { key: "ui.loading", value: "Yükleniyor..." },
    { key: "ui.error", value: "Bir hata oluştu" },
    { key: "button.submit", value: "Gönder" },
    { key: "button.cancel", value: "İptal" },
    { key: "button.save", value: "Kaydet" },
    { key: "button.delete", value: "Sil" },
    { key: "button.edit", value: "Düzenle" },
    { key: "seo.home.title", value: "BlaBlaFlower - Anasayfa" },
    {
      key: "seo.home.description",
      value: "BlaBlaFlower çok dilli web sitesine hoş geldiniz",
    },
  ];

  for (const trans of turkishTranslations) {
    const translationKey = await prisma.translationKey.findUnique({
      where: { key: trans.key },
    });

    if (translationKey) {
      await prisma.translation.upsert({
        where: {
          languageId_keyId: {
            languageId: turkish.id,
            keyId: translationKey.id,
          },
        },
        update: { value: trans.value },
        create: {
          languageId: turkish.id,
          keyId: translationKey.id,
          value: trans.value,
        },
      });
    }
  }

  console.log("✅ Türkçe çeviriler eklendi");

  // ============================================
  // ÇEVİRİLER (İngilizce)
  // ============================================
  const englishTranslations = [
    { key: "nav.home", value: "Home" },
    { key: "nav.about", value: "About Us" },
    { key: "nav.contact", value: "Contact" },
    { key: "nav.blog", value: "Blog" },
    { key: "ui.welcome", value: "Welcome!" },
    { key: "ui.loading", value: "Loading..." },
    { key: "ui.error", value: "An error occurred" },
    { key: "button.submit", value: "Submit" },
    { key: "button.cancel", value: "Cancel" },
    { key: "button.save", value: "Save" },
    { key: "button.delete", value: "Delete" },
    { key: "button.edit", value: "Edit" },
    { key: "seo.home.title", value: "BlaBlaFlower - Home" },
    {
      key: "seo.home.description",
      value: "Welcome to BlaBlaFlower multilingual website",
    },
  ];

  for (const trans of englishTranslations) {
    const translationKey = await prisma.translationKey.findUnique({
      where: { key: trans.key },
    });

    if (translationKey) {
      await prisma.translation.upsert({
        where: {
          languageId_keyId: {
            languageId: english.id,
            keyId: translationKey.id,
          },
        },
        update: { value: trans.value },
        create: {
          languageId: english.id,
          keyId: translationKey.id,
          value: trans.value,
        },
      });
    }
  }

  console.log("✅ İngilizce çeviriler eklendi");

  // ============================================
  // DİNAMİK İÇERİK ÖRNEĞİ (Blog Post)
  // ============================================
  const blogPost = await prisma.dynamicContent.upsert({
    where: { slug: "ilk-blog-yazisi" },
    update: {},
    create: {
      slug: "ilk-blog-yazisi",
      type: "blog",
      isActive: true,
      sortOrder: 1,
    },
  });

  // Türkçe blog içeriği
  await prisma.dynamicContentTranslation.upsert({
    where: {
      contentId_languageId: {
        contentId: blogPost.id,
        languageId: turkish.id,
      },
    },
    update: {},
    create: {
      contentId: blogPost.id,
      languageId: turkish.id,
      title: "İlk Blog Yazımız",
      description: "Bu bizim ilk blog yazımız",
      content: "<p>Merhaba! Bu çok dilli sistemimizin ilk blog yazısı.</p>",
      metaTitle: "İlk Blog Yazımız - BlaBlaFlower",
      metaDesc: "BlaBlaFlower bloğundan ilk yazı",
    },
  });

  // İngilizce blog içeriği
  await prisma.dynamicContentTranslation.upsert({
    where: {
      contentId_languageId: {
        contentId: blogPost.id,
        languageId: english.id,
      },
    },
    update: {},
    create: {
      contentId: blogPost.id,
      languageId: english.id,
      title: "Our First Blog Post",
      description: "This is our first blog post",
      content:
        "<p>Hello! This is the first blog post of our multilingual system.</p>",
      metaTitle: "Our First Blog Post - BlaBlaFlower",
      metaDesc: "First post from BlaBlaFlower blog",
    },
  });

  console.log("✅ Örnek blog içeriği oluşturuldu");

  console.log("🎉 Seed tamamlandı!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Seed hatası:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
