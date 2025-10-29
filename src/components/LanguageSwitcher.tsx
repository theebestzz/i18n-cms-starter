"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { Select, SelectItem } from "@heroui/react";

export default function LanguageSwitcher() {
  const { currentLanguage, languages, setLanguage, isLoading } =
    useTranslation();

  if (isLoading || languages.length === 0) {
    return <div className="animate-pulse">🌐</div>;
  }

  return (
    <Select
      selectedKeys={[currentLanguage.code]}
      onChange={(e) => setLanguage(e.target.value)}
      size="sm"
      className="w-40"
      classNames={{
        trigger: "min-h-8 h-8",
      }}
      renderValue={(items) => {
        return items.map((item) => (
          <div key={item.key} className="flex items-center gap-2">
            <span>{item.data?.flagEmoji}</span>
            <span>{item.data?.nativeName}</span>
          </div>
        ));
      }}
    >
      {languages.map((lang) => (
        <SelectItem
          key={lang.code}
          value={lang.code}
          textValue={lang.nativeName}
          data={lang}
          startContent={<span className="text-xl">{lang.flagEmoji}</span>}
        >
          {lang.nativeName}
        </SelectItem>
      ))}
    </Select>
  );
}
