import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Çeviriyi güncelle
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { languageId, value } = body;

    const translation = await prisma.translation.upsert({
      where: {
        languageId_keyId: {
          languageId,
          keyId: id,
        },
      },
      update: {
        value,
      },
      create: {
        keyId: id,
        languageId,
        value,
      },
    });

    return NextResponse.json({ translation });
  } catch (error) {
    console.error("Çeviri güncelleme hatası:", error);
    return NextResponse.json(
      { error: "Çeviri güncellenirken hata oluştu" },
      { status: 500 }
    );
  }
}

// Çeviri anahtarını sil
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.translationKey.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Çeviri anahtarı silindi" });
  } catch (error) {
    console.error("Çeviri silme hatası:", error);
    return NextResponse.json(
      { error: "Çeviri silinirken hata oluştu" },
      { status: 500 }
    );
  }
}
