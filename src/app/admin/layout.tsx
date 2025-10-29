import React from "react";
import Link from "next/link";
import { Button, Chip } from "@heroui/react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">🌍</span>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Çok Dilli Yönetim Paneli
                </h1>
                <p className="text-sm text-gray-500">BlaBlaFlower CMS</p>
              </div>
            </div>
            <Link href="/">
              <Button
                color="primary"
                variant="flat"
                startContent={<span>←</span>}
              >
                Siteye Dön
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b sticky top-[73px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-1">
            <NavLink href="/admin" icon="📊" label="Dashboard" />
            <NavLink href="/admin/languages" icon="🌐" label="Diller" />
            <NavLink
              href="/admin/translations"
              icon="📝"
              label="Statik Çeviriler"
            />
            <NavLink
              href="/admin/content"
              icon="📄"
              label="Dinamik İçerikler"
              badge="Soon"
            />
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}

function NavLink({
  href,
  icon,
  label,
  badge,
}: {
  href: string;
  icon: string;
  label: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="relative px-4 py-3 text-gray-700 hover:text-primary hover:bg-primary/5 transition-colors rounded-t-lg flex items-center space-x-2 group"
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{label}</span>
      {badge && (
        <Chip size="sm" color="warning" variant="flat">
          {badge}
        </Chip>
      )}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform" />
    </Link>
  );
}
