import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL ?? "Lumière Bistro <onboarding@resend.dev>";

export async function sendVerificationEmail(
  email: string,
  name: string,
  token: string
) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const verifyUrl = `${baseUrl}/verify-email?token=${token}`;

  if (!resend) {
    console.log("\n📧 [DEV] Verification email (no RESEND_API_KEY set):");
    console.log(`   To: ${email}`);
    console.log(`   Link: ${verifyUrl}\n`);
    return { success: true, dev: true };
  }

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "Verify your Lumière Bistro account",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; padding: 40px 24px; background: #0f0f0f; color: #f5f0e8;">
        <h1 style="color: #c9a962; font-weight: 400; letter-spacing: 2px;">LUMIÈRE BISTRO</h1>
        <p style="color: #d4cfc4; line-height: 1.6;">Hello ${name},</p>
        <p style="color: #d4cfc4; line-height: 1.6;">
          Welcome to Lumière Bistro. Please verify your email address to complete your account setup and start reserving tables.
        </p>
        <a href="${verifyUrl}" style="display: inline-block; margin: 24px 0; padding: 14px 32px; background: #c9a962; color: #0f0f0f; text-decoration: none; letter-spacing: 1px; font-size: 14px;">
          VERIFY EMAIL
        </a>
        <p style="color: #8a8578; font-size: 13px; line-height: 1.6;">
          This link expires in 24 hours. If you didn't create an account, you can safely ignore this email.
        </p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    throw new Error("Failed to send verification email");
  }

  return { success: true, dev: false };
}

export async function sendReservationConfirmation(
  email: string,
  name: string,
  details: { date: string; time: string; guests: number }
) {
  if (!resend) {
    console.log("\n📧 [DEV] Reservation confirmation:", { email, ...details });
    return;
  }

  await resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "Your table reservation is confirmed — Lumière Bistro",
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; padding: 40px 24px; background: #0f0f0f; color: #f5f0e8;">
        <h1 style="color: #c9a962; font-weight: 400;">Reservation Confirmed</h1>
        <p style="color: #d4cfc4;">Dear ${name},</p>
        <p style="color: #d4cfc4;">Your table at Lumière Bistro has been reserved:</p>
        <ul style="color: #c9a962; list-style: none; padding: 0;">
          <li>📅 ${details.date}</li>
          <li>🕐 ${details.time}</li>
          <li>👥 ${details.guests} guests</li>
        </ul>
        <p style="color: #8a8578; font-size: 13px;">We look forward to welcoming you.</p>
      </div>
    `,
  });
}
