"use client";

import { useState, useEffect } from "react";
import type { Language } from "@/types/translation";
import TranslationFormModal from "@/components/admin/TranslationFormModal";
import MissingTranslationsDashboard from "@/components/admin/MissingTranslationsDashboard";
import { Button, Card, CardBody, Chip } from "@heroui/react";

interface TranslationKey {
  id: string;
  key: string;
  category: string;
  description?: string;
  translations: Array<{
    id: string;
    value: string;
    language: {
      id: string;
      code: string;
      name: string;
      flagEmoji: string;
    };
  }>;
}

export default function TranslationsPage() {
  const [translationKeys, setTranslationKeys] = useState<TranslationKey[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingKey, setEditingKey] = useState<TranslationKey | null>(null);

  const loadData = async () => {
    try {
      const [transRes, langRes] = await Promise.all([
        fetch("/api/admin/translations"),
        fetch("/api/admin/languages"),
      ]);

      const transData = await transRes.json();
      const langData = await langRes.json();

      setTranslationKeys(transData.translationKeys || []);
      setLanguages(langData.languages || []);
    } catch (error) {
      console.error("Veri yükleme hatası:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (isLoading) {
    return <div className="text-center py-12">Yükleniyor...</div>;
  }

  // Kategorilere göre grupla
  const categories = Array.from(
    new Set(translationKeys.map((tk) => tk.category))
  );

  const handleEdit = (key: TranslationKey) => {
    setEditingKey(key);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingKey(null);
  };

  const handleSuccess = () => {
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            📝 Statik Çeviriler
          </h2>
          <p className="text-sm text-default-500 mt-1">
            {translationKeys.length} çeviri anahtarı • {languages.length} aktif
            dil
          </p>
        </div>
        <Button
          color="primary"
          onPress={() => setShowModal(true)}
          startContent={<span>+</span>}
        >
          Yeni Çeviri Ekle
        </Button>
      </div>

      {/* Modal */}
      <TranslationFormModal
        isOpen={showModal}
        onClose={handleModalClose}
        onSuccess={handleSuccess}
        languages={languages}
        editingKey={editingKey}
      />

      {/* Eksik Çeviriler Dashboard */}
      {translationKeys.length > 0 && languages.length > 0 && (
        <MissingTranslationsDashboard
          translationKeys={translationKeys}
          languages={languages}
          onEditClick={handleEdit}
        />
      )}

      {categories.map((category) => {
        const categoryKeys = translationKeys.filter(
          (tk) => tk.category === category
        );

        return (
          <Card key={category}>
            <CardBody className="p-0">
              <div className="px-6 py-4 border-b bg-default-50">
                <h3 className="text-lg font-bold text-gray-900 uppercase">
                  📁 {category}
                </h3>
              </div>
              <div className="divide-y">
                {categoryKeys.map((tk) => (
                  <div key={tk.id} className="px-6 py-4 hover:bg-default-50">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <code className="text-sm font-bold text-primary">
                            {tk.key}
                          </code>
                          <Button
                            size="sm"
                            color="primary"
                            variant="flat"
                            onPress={() => handleEdit(tk)}
                            startContent={<span>✏️</span>}
                          >
                            Düzenle
                          </Button>
                        </div>
                        {tk.description && (
                          <p className="text-sm text-default-500 mt-1">
                            {tk.description}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Chip size="sm" variant="flat">
                          {tk.translations.length}/{languages.length} dil
                        </Chip>
                        {tk.translations.length < languages.length && (
                          <Chip size="sm" color="warning" variant="flat">
                            ⚠️ Eksik
                          </Chip>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {tk.translations.map((trans) => (
                        <Card key={trans.id} shadow="none" className="border">
                          <CardBody className="p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xl">
                                {trans.language.flagEmoji}
                              </span>
                              <span className="text-xs font-medium text-default-500">
                                {trans.language.name}
                              </span>
                            </div>
                            <p className="text-sm text-gray-900">
                              {trans.value}
                            </p>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        );
      })}

      {translationKeys.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Henüz çeviri eklenmemiş
        </div>
      )}
    </div>
  );
}
