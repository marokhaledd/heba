import { NextResponse } from "next/server";
import content from "../../../content.config.js";

export async function POST(request) {
  const body = await request.json();
  const submitted = (body?.password || "").trim().toLowerCase();
  const correct = content.password.trim().toLowerCase();

  if (submitted === correct) {
    const response = NextResponse.json({ success: true });
    response.cookies.set("gift_unlocked_v2", "true", {
      httpOnly: true,
      sameSite: "lax",
      path: "/"
      // مفيش maxAge هنا عمدًا: الكوكي بتتمسح لما المتصفح يتقفل، فالباسورد هيتطلب تاني كل مرة
    });
    return response;
  }

  return NextResponse.json({ success: false }, { status: 401 });
}
