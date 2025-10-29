import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Tüm dilleri listele (admin)
export async function GET() {
  try {
    const languages = await prisma.language.findMany({
      orderBy: { sortOrder: "asc" },
    });

    return NextResponse.json({ languages });
  } catch (error) {
    console.error("Dil listesi hatası:", error);
    return NextResponse.json(
      { error: "Diller yüklenirken hata oluştu" },
      { status: 500 }
    );
  }
}

// Yeni dil ekle
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      code,
      name,
      nativeName,
      flagEmoji,
      isDefault,
      isActive,
      sortOrder,
    } = body;

    // Kod kontrolü
    const existingLang = await prisma.language.findUnique({
      where: { code },
    });

    if (existingLang) {
      return NextResponse.json(
        { error: "Bu dil kodu zaten mevcut" },
        { status: 400 }
      );
    }

    // Eğer default olarak işaretlendiyse, diğerlerini kaldır
    if (isDefault) {
      await prisma.language.updateMany({
        where: { isDefault: true },
        data: { isDefault: false },
      });
    }

    const language = await prisma.language.create({
      data: {
        code,
        name,
        nativeName,
        flagEmoji: flagEmoji || "🌐",
        isDefault: isDefault || false,
        isActive: isActive !== undefined ? isActive : true,
        sortOrder: sortOrder || 0,
      },
    });

    return NextResponse.json({ language }, { status: 201 });
  } catch (error) {
    console.error("Dil ekleme hatası:", error);
    return NextResponse.json(
      { error: "Dil eklenirken hata oluştu" },
      { status: 500 }
    );
  }
}
