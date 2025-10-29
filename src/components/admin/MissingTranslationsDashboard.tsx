"use client";

import { Language } from "@/types/translation";
import { Card, CardBody, Progress, Button, Chip } from "@heroui/react";

interface MissingTranslationsDashboardProps {
  translationKeys: any[];
  languages: Language[];
  onEditClick: (key: any) => void;
}

export default function MissingTranslationsDashboard({
  translationKeys,
  languages,
  onEditClick,
}: MissingTranslationsDashboardProps) {
  const languageStats = languages.map((lang) => {
    const totalKeys = translationKeys.length;
    const translatedKeys = translationKeys.filter((tk) =>
      tk.translations.some((t: any) => t.language.code === lang.code)
    ).length;

    const percentage = totalKeys > 0 ? (translatedKeys / totalKeys) * 100 : 0;

    return {
      language: lang,
      total: totalKeys,
      translated: translatedKeys,
      missing: totalKeys - translatedKeys,
      percentage,
    };
  });

  const missingTranslations = translationKeys
    .map((tk) => {
      const missingLanguages = languages.filter(
        (lang) =>
          !tk.translations.some((t: any) => t.language.code === lang.code)
      );

      return {
        key: tk,
        missingLanguages,
      };
    })
    .filter((item) => item.missingLanguages.length > 0);

  const totalMissing = missingTranslations.reduce(
    (acc, item) => acc + item.missingLanguages.length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Genel İstatistikler */}
      <Card>
        <CardBody className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                📊 Çeviri Durumu
              </h3>
              <p className="text-sm text-default-500 mt-1">
                Tüm diller için çeviri tamamlanma oranları
              </p>
            </div>
            {totalMissing === 0 ? (
              <Chip color="success" size="lg" variant="flat">
                ✅ Tamamlandı
              </Chip>
            ) : (
              <Chip color="warning" size="lg" variant="flat">
                ⚠️ {totalMissing} Eksik
              </Chip>
            )}
          </div>

          <div className="space-y-4">
            {languageStats.map((stat) => (
              <div key={stat.language.code}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{stat.language.flagEmoji}</span>
                    <span className="font-medium text-gray-900">
                      {stat.language.nativeName}
                    </span>
                  </div>
                  <div className="text-sm text-default-500">
                    <span className="font-bold text-gray-900">
                      {stat.translated}
                    </span>
                    /{stat.total}
                    <span className="ml-2 text-xs">
                      ({stat.percentage.toFixed(0)}%)
                    </span>
                  </div>
                </div>
                <Progress
                  value={stat.percentage}
                  color={
                    stat.percentage === 100
                      ? "success"
                      : stat.percentage >= 75
                      ? "primary"
                      : stat.percentage >= 50
                      ? "warning"
                      : "danger"
                  }
                  size="sm"
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Eksik Çeviriler */}
      {totalMissing > 0 && (
        <Card>
          <CardBody className="p-0">
            <div className="px-6 py-4 border-b bg-warning-50">
              <h3 className="text-lg font-bold text-gray-900">
                ⚠️ Eksik Çeviriler
              </h3>
              <p className="text-sm text-default-600 mt-1">
                {missingTranslations.length} anahtar eksik çevirilere sahip
              </p>
            </div>
            <div className="divide-y max-h-96 overflow-y-auto">
              {missingTranslations.map((item) => (
                <div
                  key={item.key.id}
                  className="px-6 py-4 hover:bg-default-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <code className="text-sm font-bold text-primary">
                          {item.key.key}
                        </code>
                        <Chip size="sm" variant="flat">
                          {item.key.category}
                        </Chip>
                      </div>
                      {item.key.description && (
                        <p className="text-sm text-default-500 mb-2">
                          {item.key.description}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1">
                        {item.missingLanguages.map((lang) => (
                          <Chip
                            key={lang.code}
                            size="sm"
                            color="warning"
                            variant="flat"
                            startContent={<span>{lang.flagEmoji}</span>}
                          >
                            {lang.nativeName}
                          </Chip>
                        ))}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      color="primary"
                      onPress={() => onEditClick(item.key)}
                    >
                      Tamamla
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      )}

      {/* Başarı Mesajı */}
      {totalMissing === 0 && (
        <Card className="bg-success-50 border-success-200">
          <CardBody className="p-6 text-center">
            <div className="text-5xl mb-3">🎉</div>
            <h3 className="text-2xl font-bold text-success-900 mb-2">
              Tebrikler!
            </h3>
            <p className="text-success-700">
              Tüm çeviri anahtarları tüm dillerde tamamlanmış
            </p>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
