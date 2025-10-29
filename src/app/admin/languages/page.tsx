"use client";

import { useState, useEffect } from "react";
import type { Language } from "@/types/translation";
import {
  Button,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Input,
  Switch,
  Card,
  CardBody,
} from "@heroui/react";

export default function LanguagesPage() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newLanguage, setNewLanguage] = useState({
    code: "",
    name: "",
    nativeName: "",
    flagEmoji: "🌐",
    isDefault: false,
    isActive: true,
    sortOrder: 0,
  });

  const loadLanguages = async () => {
    try {
      const res = await fetch("/api/admin/languages");
      const data = await res.json();
      setLanguages(data.languages || []);
    } catch (error) {
      console.error("Dil yükleme hatası:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLanguages();
  }, []);

  const handleAddLanguage = async () => {
    try {
      const res = await fetch("/api/admin/languages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newLanguage),
      });

      if (res.ok) {
        setShowModal(false);
        setNewLanguage({
          code: "",
          name: "",
          nativeName: "",
          flagEmoji: "🌐",
          isDefault: false,
          isActive: true,
          sortOrder: 0,
        });
        loadLanguages();
      }
    } catch (error) {
      console.error("Dil ekleme hatası:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bu dili silmek istediğinizden emin misiniz?")) return;

    try {
      const res = await fetch(`/api/admin/languages/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        loadLanguages();
      } else {
        const data = await res.json();
        alert(data.error);
      }
    } catch (error) {
      console.error("Dil silme hatası:", error);
    }
  };

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      await fetch(`/api/admin/languages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !isActive }),
      });
      loadLanguages();
    } catch (error) {
      console.error("Dil güncelleme hatası:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin text-4xl">⚙️</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">🌐 Diller</h2>
          <p className="text-gray-600 mt-1">
            {languages.length} dil yönetiliyor
          </p>
        </div>
        <Button
          color="primary"
          onPress={() => setShowModal(true)}
          startContent={<span>+</span>}
        >
          Yeni Dil Ekle
        </Button>
      </div>

      {/* Languages Table */}
      <Card>
        <CardBody className="p-0">
          <Table aria-label="Diller tablosu" removeWrapper>
            <TableHeader>
              <TableColumn>BAYRAK</TableColumn>
              <TableColumn>KOD</TableColumn>
              <TableColumn>DİL ADI</TableColumn>
              <TableColumn>NATİVE İSİM</TableColumn>
              <TableColumn>DURUM</TableColumn>
              <TableColumn>VARSAYILAN</TableColumn>
              <TableColumn align="end">İŞLEMLER</TableColumn>
            </TableHeader>
            <TableBody>
              {languages.map((lang) => (
                <TableRow key={lang.id}>
                  <TableCell>
                    <span className="text-2xl">{lang.flagEmoji}</span>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono font-bold text-primary">
                      {lang.code}
                    </span>
                  </TableCell>
                  <TableCell>{lang.name}</TableCell>
                  <TableCell>{lang.nativeName}</TableCell>
                  <TableCell>
                    <Switch
                      size="sm"
                      isSelected={lang.isActive}
                      onValueChange={() => toggleActive(lang.id, lang.isActive)}
                      color="success"
                    >
                      {lang.isActive ? "Aktif" : "Pasif"}
                    </Switch>
                  </TableCell>
                  <TableCell>
                    {lang.isDefault && (
                      <Chip color="primary" size="sm" variant="flat">
                        ⭐ Default
                      </Chip>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      {!lang.isDefault && (
                        <Button
                          size="sm"
                          color="danger"
                          variant="flat"
                          onPress={() => handleDelete(lang.id)}
                        >
                          🗑️
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardBody>
      </Card>

      {/* Add Language Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} size="2xl">
        <ModalContent>
          <ModalHeader>
            <h3 className="text-xl font-bold">Yeni Dil Ekle</h3>
          </ModalHeader>
          <ModalBody>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Dil Kodu"
                  placeholder="tr, en, de"
                  value={newLanguage.code}
                  onValueChange={(value) =>
                    setNewLanguage({
                      ...newLanguage,
                      code: value.toLowerCase(),
                    })
                  }
                  isRequired
                  classNames={{ input: "font-mono" }}
                />
                <Input
                  label="Bayrak Emoji"
                  placeholder="🇹🇷"
                  value={newLanguage.flagEmoji}
                  onValueChange={(value) =>
                    setNewLanguage({ ...newLanguage, flagEmoji: value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Dil Adı"
                  placeholder="Türkçe"
                  value={newLanguage.name}
                  onValueChange={(value) =>
                    setNewLanguage({ ...newLanguage, name: value })
                  }
                  isRequired
                />
                <Input
                  label="Native İsim"
                  placeholder="Türkçe"
                  value={newLanguage.nativeName}
                  onValueChange={(value) =>
                    setNewLanguage({ ...newLanguage, nativeName: value })
                  }
                  isRequired
                />
              </div>
              <div className="flex gap-4">
                <Switch
                  isSelected={newLanguage.isDefault}
                  onValueChange={(value) =>
                    setNewLanguage({ ...newLanguage, isDefault: value })
                  }
                >
                  Varsayılan Dil
                </Switch>
                <Switch
                  isSelected={newLanguage.isActive}
                  onValueChange={(value) =>
                    setNewLanguage({ ...newLanguage, isActive: value })
                  }
                >
                  Aktif
                </Switch>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="flat" onPress={() => setShowModal(false)}>
              İptal
            </Button>
            <Button color="primary" onPress={handleAddLanguage}>
              Kaydet
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
