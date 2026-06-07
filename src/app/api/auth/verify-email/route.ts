import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    const verifyToken = await prisma.verifyToken.findUnique({
      where: { token },
      include: { user: true },
    });

    if (!verifyToken) {
      return NextResponse.json(
        { error: "Invalid or expired verification link" },
        { status: 400 }
      );
    }

    if (verifyToken.expiresAt < new Date()) {
      await prisma.verifyToken.delete({ where: { id: verifyToken.id } });
      return NextResponse.json(
        { error: "Verification link has expired. Please request a new one." },
        { status: 400 }
      );
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { id: verifyToken.userId },
        data: { emailVerified: true },
      }),
      prisma.verifyToken.deleteMany({
        where: { userId: verifyToken.userId },
      }),
    ]);

    return NextResponse.json({
      message: "Email verified successfully! You can now log in.",
      email: verifyToken.user.email,
    });
  } catch (error) {
    console.error("Verify email error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
