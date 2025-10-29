import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Tüm çeviri anahtarlarını ve çevirilerini getir
export async function GET() {
  try {
    const translationKeys = await prisma.translationKey.findMany({
      orderBy: { key: "asc" },
      include: {
        translations: {
          include: {
            language: true,
          },
        },
      },
    });

    return NextResponse.json({ translationKeys });
  } catch (error) {
    console.error("Çeviri listesi hatası:", error);
    return NextResponse.json(
      { error: "Çeviriler yüklenirken hata oluştu" },
      { status: 500 }
    );
  }
}

// Yeni çeviri anahtarı ve çevirilerini ekle
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, category, description, translations } = body;

    // Anahtar kontrolü
    const existingKey = await prisma.translationKey.findUnique({
      where: { key },
    });

    if (existingKey) {
      return NextResponse.json(
        { error: "Bu anahtar zaten mevcut" },
        { status: 400 }
      );
    }

    // Anahtarı oluştur
    const translationKey = await prisma.translationKey.create({
      data: {
        key,
        category,
        description,
      },
    });

    // Çevirileri ekle
    if (translations && Array.isArray(translations)) {
      for (const trans of translations) {
        await prisma.translation.create({
          data: {
            keyId: translationKey.id,
            languageId: trans.languageId,
            value: trans.value,
          },
        });
      }
    }

    return NextResponse.json({ translationKey }, { status: 201 });
  } catch (error) {
    console.error("Çeviri ekleme hatası:", error);
    return NextResponse.json(
      { error: "Çeviri eklenirken hata oluştu" },
      { status: 500 }
    );
  }
}
