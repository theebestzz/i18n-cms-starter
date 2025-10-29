import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Aktif dilleri listele
export async function GET() {
  try {
    const languages = await prisma.language.findMany({
      where: { isActive: true },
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
