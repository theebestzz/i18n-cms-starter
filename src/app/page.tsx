"use client";

import React from "react";
import { useTranslation } from "@/contexts/TranslationContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Link from "next/link";
import { Button, Card, CardBody } from "@heroui/react";

export default function Home() {
  const { t, isLoading, currentLanguage } = useTranslation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">🌐</div>
          <p className="text-gray-600">{t("ui.loading", "Yükleniyor...")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">🌸 BlaBlaFlower</h1>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Link href="/admin">
              <Button color="primary" startContent={<span>⚙️</span>}>
                {t("nav.admin", "Admin Panel")}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            {t("ui.welcome", "Hoş Geldiniz!")} 🎉
          </h2>
          <p className="text-xl text-gray-600 mb-2">
            {t(
              "seo.home.description",
              "BlaBlaFlower çok dilli web sitesine hoş geldiniz"
            )}
          </p>
          <p className="text-sm text-gray-500">
            {currentLanguage.flagEmoji} {t("ui.currentLang", "Şu an")}:{" "}
            {currentLanguage.nativeName}
          </p>
        </div>

        {/* Navigation Demo */}
        <Card className="mb-8">
          <CardBody className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t("nav.menu", "📱 Menü Örnekleri")}
            </h3>
            <nav className="flex flex-wrap gap-4">
              <Button color="primary" variant="flat">
                {t("nav.home", "Anasayfa")}
              </Button>
              <Button color="success" variant="flat">
                {t("nav.about", "Hakkımızda")}
              </Button>
              <Button color="secondary" variant="flat">
                {t("nav.contact", "İletişim")}
              </Button>
              <Button color="warning" variant="flat">
                {t("nav.blog", "Blog")}
              </Button>
            </nav>
          </CardBody>
        </Card>

        {/* Buttons Demo */}
        <Card className="mb-8">
          <CardBody className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {t("ui.buttonsDemo", "🔘 Buton Örnekleri")}
            </h3>
            <div className="flex flex-wrap gap-4">
              <Button color="success">{t("button.submit", "Gönder")}</Button>
              <Button color="primary">{t("button.save", "Kaydet")}</Button>
              <Button color="warning">{t("button.edit", "Düzenle")}</Button>
              <Button color="danger">{t("button.delete", "Sil")}</Button>
              <Button color="default">{t("button.cancel", "İptal")}</Button>
            </div>
          </CardBody>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardBody className="p-6 text-center">
              <div className="text-5xl mb-4">🌐</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                {t("features.multiLang", "Çoklu Dil Desteği")}
              </h4>
              <p className="text-default-500">
                {t("features.multiLangDesc", "Sınırsız dil ekleyin ve yönetin")}
              </p>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-6 text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                {t("features.fast", "Hızlı ve Verimli")}
              </h4>
              <p className="text-default-500">
                {t(
                  "features.fastDesc",
                  "Database tabanlı hızlı çeviri sistemi"
                )}
              </p>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="p-6 text-center">
              <div className="text-5xl mb-4">🎨</div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                {t("features.easy", "Kolay Yönetim")}
              </h4>
              <p className="text-default-500">
                {t(
                  "features.easyDesc",
                  "Admin panel ile kolay içerik yönetimi"
                )}
              </p>
            </CardBody>
          </Card>
        </div>

        {/* Info Box */}
        <Card className="bg-gradient-to-br from-primary to-secondary">
          <CardBody className="p-8 text-white text-center">
            <h3 className="text-3xl font-bold mb-4">
              {t("cta.ready", "🚀 Başlamaya Hazır mısınız?")}
            </h3>
            <p className="text-lg mb-6 text-white/90">
              {t(
                "cta.description",
                "Admin panelden dil ve çeviri yönetimine göz atın"
              )}
            </p>
            <Link href="/admin">
              <Button
                size="lg"
                className="bg-white text-primary font-bold"
                startContent={<span>⚙️</span>}
              >
                {t("cta.goAdmin", "Admin Panele Git")}
              </Button>
            </Link>
          </CardBody>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            {t(
              "footer.copyright",
              "© 2025 BlaBlaFlower - Tüm hakları saklıdır"
            )}
          </p>
          <p className="text-sm text-gray-500 mt-2">
            {t("footer.tech", "Next.js + Prisma + PostgreSQL ile geliştirildi")}
          </p>
        </div>
      </footer>
    </div>
  );
}
