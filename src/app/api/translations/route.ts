import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Belirli dil için tüm çevirileri getir
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const langCode = searchParams.get("lang") || "tr";

    // Dili bul
    const language = await prisma.language.findUnique({
      where: { code: langCode },
    });

    if (!language) {
      return NextResponse.json({ error: "Dil bulunamadı" }, { status: 404 });
    }

    // Tüm çevirileri getir
    const translations = await prisma.translation.findMany({
      where: { languageId: language.id },
      include: {
        key: true,
      },
    });

    // Key-value formatına çevir
    const translationsMap: Record<string, string> = {};
    translations.forEach((trans) => {
      translationsMap[trans.key.key] = trans.value;
    });

    return NextResponse.json({ translations: translationsMap });
  } catch (error) {
    console.error("Çeviri yükleme hatası:", error);
    return NextResponse.json(
      { error: "Çeviriler yüklenirken hata oluştu" },
      { status: 500 }
    );
  }
}
