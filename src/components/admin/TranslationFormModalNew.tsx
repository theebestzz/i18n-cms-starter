"use client";

import { useState, useEffect } from "react";
import { Language } from "@/types/translation";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
  Tabs,
  Tab,
} from "@heroui/react";

interface TranslationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  languages: Language[];
  editingKey?: {
    id: string;
    key: string;
    category: string;
    description?: string;
    translations: any[];
  } | null;
}

const categories = [
  { value: "navigation", label: "Navigation" },
  { value: "ui", label: "UI Elements" },
  { value: "form", label: "Forms" },
  { value: "error", label: "Errors" },
  { value: "seo", label: "SEO" },
  { value: "other", label: "Other" },
];

export default function TranslationFormModal({
  isOpen,
  onClose,
  onSuccess,
  languages,
  editingKey,
}: TranslationFormModalProps) {
  const [activeTab, setActiveTab] = useState(languages[0]?.code || "tr");
  const [formData, setFormData] = useState({
    key: "",
    category: "ui",
    description: "",
  });
  const [translations, setTranslations] = useState<
    Record<string, { value: string; languageId: string }>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingKey) {
      setFormData({
        key: editingKey.key,
        category: editingKey.category,
        description: editingKey.description || "",
      });

      const translationsMap: Record<
        string,
        { value: string; languageId: string }
      > = {};
      editingKey.translations.forEach((trans: any) => {
        translationsMap[trans.language.code] = {
          value: trans.value,
          languageId: trans.language.id,
        };
      });
      setTranslations(translationsMap);
    } else {
      setFormData({ key: "", category: "ui", description: "" });
      setTranslations({});
    }
  }, [editingKey, isOpen]);

  const handleTranslationChange = (langCode: string, value: string) => {
    const language = languages.find((l) => l.code === langCode);
    if (language) {
      setTranslations((prev) => ({
        ...prev,
        [langCode]: { value, languageId: language.id },
      }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      if (editingKey) {
        for (const [langCode, trans] of Object.entries(translations)) {
          if (trans.value.trim()) {
            await fetch(`/api/admin/translations/${editingKey.id}`, {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                languageId: trans.languageId,
                value: trans.value,
              }),
            });
          }
        }
      } else {
        const translationsArray = Object.entries(translations)
          .filter(([_, trans]) => trans.value.trim())
          .map(([_, trans]) => ({
            languageId: trans.languageId,
            value: trans.value,
          }));

        const response = await fetch("/api/admin/translations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            translations: translationsArray,
          }),
        });

        if (!response.ok) {
          const error = await response.json();
          alert(error.error || "Hata oluştu");
          return;
        }
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Çeviri kaydetme hatası:", error);
      alert("Bir hata oluştu");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filledCount = Object.values(translations).filter((t) =>
    t.value.trim()
  ).length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      scrollBehavior="inside"
      classNames={{
        base: "bg-white",
        header: "border-b border-gray-200",
        body: "py-6",
        footer: "border-t border-gray-200",
      }}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold">
            {editingKey ? "✏️ Çeviri Düzenle" : "➕ Yeni Çeviri Ekle"}
          </h2>
        </ModalHeader>

        <ModalBody>
          {/* Key Bilgileri */}
          <div className="space-y-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Çeviri Anahtarı (Key)"
                placeholder="örn: home.welcome"
                value={formData.key}
                onValueChange={(value) =>
                  setFormData({ ...formData, key: value })
                }
                isRequired
                isDisabled={!!editingKey}
                classNames={{
                  input: "font-mono",
                }}
                description="Nokta ile kategori ayırın"
              />

              <Select
                label="Kategori"
                placeholder="Kategori seçin"
                selectedKeys={[formData.category]}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                isRequired
              >
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </Select>
            </div>

            <Input
              label="Açıklama (Opsiyonel)"
              placeholder="Bu çeviri ne için kullanılıyor?"
              value={formData.description}
              onValueChange={(value) =>
                setFormData({ ...formData, description: value })
              }
            />
          </div>

          {/* Language Tabs */}
          <Tabs
            selectedKey={activeTab}
            onSelectionChange={(key) => setActiveTab(key as string)}
            color="primary"
            variant="underlined"
            classNames={{
              tabList:
                "gap-6 w-full relative rounded-none p-0 border-b border-divider",
              cursor: "w-full bg-primary",
              tab: "max-w-fit px-0 h-12",
            }}
          >
            {languages.map((lang) => (
              <Tab
                key={lang.code}
                title={
                  <div className="flex items-center space-x-2">
                    <span className="text-xl">{lang.flagEmoji}</span>
                    <span>{lang.nativeName}</span>
                    {translations[lang.code]?.value && (
                      <span className="text-success">✓</span>
                    )}
                  </div>
                }
              >
                <div className="py-4">
                  <Textarea
                    label={`Çeviri Metni ${lang.isDefault ? "*" : ""}`}
                    placeholder={`${lang.nativeName} dilinde çeviri girin...`}
                    value={translations[lang.code]?.value || ""}
                    onValueChange={(value) =>
                      handleTranslationChange(lang.code, value)
                    }
                    isRequired={lang.isDefault}
                    minRows={4}
                    description={
                      lang.isDefault
                        ? "⭐ Varsayılan dil - zorunlu"
                        : `${
                            translations[lang.code]?.value?.length || 0
                          } karakter`
                    }
                  />
                </div>
              </Tab>
            ))}
          </Tabs>
        </ModalBody>

        <ModalFooter>
          <div className="flex w-full justify-between items-center">
            <p className="text-sm text-default-500">
              {filledCount}/{languages.length} dil dolduruldu
            </p>
            <div className="flex gap-2">
              <Button color="default" variant="flat" onPress={onClose}>
                İptal
              </Button>
              <Button
                color="primary"
                onPress={handleSubmit}
                isLoading={isSubmitting}
              >
                {editingKey ? "💾 Güncelle" : "✅ Kaydet"}
              </Button>
            </div>
          </div>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
