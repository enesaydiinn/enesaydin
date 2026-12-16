import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "Bu form artık kullanılmıyor." }, { status: 410 });
}
