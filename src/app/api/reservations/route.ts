import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { sendReservationConfirmation } from "@/lib/email";
import { reservationSchema } from "@/lib/validation";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const reservations = await prisma.reservation.findMany({
    where: { userId: session.userId },
    orderBy: [{ date: "asc" }, { time: "asc" }],
  });

  return NextResponse.json({ reservations });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = reservationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { date, time, guests, specialNote } = parsed.data;
    const reservationDate = new Date(date);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (reservationDate < today) {
      return NextResponse.json(
        { error: "Cannot book a reservation in the past" },
        { status: 400 }
      );
    }

    const existing = await prisma.reservation.findFirst({
      where: {
        date: reservationDate,
        time,
        status: "CONFIRMED",
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "This time slot is no longer available" },
        { status: 409 }
      );
    }

    const reservation = await prisma.reservation.create({
      data: {
        userId: session.userId,
        date: reservationDate,
        time,
        guests,
        specialNote: specialNote || null,
      },
    });

    await sendReservationConfirmation(session.email, session.name, {
      date: reservationDate.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      time,
      guests,
    });

    return NextResponse.json({
      message: "Reservation confirmed!",
      reservation,
    });
  } catch (error) {
    console.error("Create reservation error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
