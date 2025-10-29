import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Dil güncelle
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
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

    // Eğer default olarak işaretlendiyse, diğerlerini kaldır
    if (isDefault) {
      await prisma.language.updateMany({
        where: {
          isDefault: true,
          NOT: { id },
        },
        data: { isDefault: false },
      });
    }

    const language = await prisma.language.update({
      where: { id },
      data: {
        ...(code && { code }),
        ...(name && { name }),
        ...(nativeName && { nativeName }),
        ...(flagEmoji && { flagEmoji }),
        ...(isDefault !== undefined && { isDefault }),
        ...(isActive !== undefined && { isActive }),
        ...(sortOrder !== undefined && { sortOrder }),
      },
    });

    return NextResponse.json({ language });
  } catch (error) {
    console.error("Dil güncelleme hatası:", error);
    return NextResponse.json(
      { error: "Dil güncellenirken hata oluştu" },
      { status: 500 }
    );
  }
}

// Dil sil
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Default dili silmeye çalışıyorsa engelle
    const language = await prisma.language.findUnique({
      where: { id },
    });

    if (language?.isDefault) {
      return NextResponse.json(
        { error: "Varsayılan dil silinemez" },
        { status: 400 }
      );
    }

    await prisma.language.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Dil silindi" });
  } catch (error) {
    console.error("Dil silme hatası:", error);
    return NextResponse.json(
      { error: "Dil silinirken hata oluştu" },
      { status: 500 }
    );
  }
}
