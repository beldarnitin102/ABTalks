import nodemailer from "nodemailer";

let transporter = null;
let smtpReady = false;

function buildTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 465,
    secure: Number(SMTP_PORT) !== 587, // true for 465, false for 587 (STARTTLS)
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function initMailer() {
  transporter = buildTransporter();
  if (!transporter) {
    console.warn(
      "[mailer] SMTP not configured — OTPs will be printed to the server console instead of emailed. " +
        "Fill SMTP_USER / SMTP_PASS in .env to send real emails."
    );
    smtpReady = false;
    return;
  }
  try {
    await transporter.verify();
    smtpReady = true;
    console.log("[mailer] SMTP connection verified — OTP emails will be sent for real");
  } catch (err) {
    smtpReady = false;
    console.error(
      "[mailer] SMTP verification failed, falling back to console OTP delivery:",
      err.message
    );
  }
}

/**
 * Sends the OTP. Always resolves — never throws — so a flaky mail provider
 * can never take the API down. If SMTP isn't configured/reachable, the code
 * is logged server-side instead (clearly marked as dev-mode fallback).
 */
export async function sendOtpEmail(email, code) {
  const subject = `${code} is your ABTalks verification code`;
  const text = `Your ABTalks sign-in code is ${code}. It expires in ${
    process.env.OTP_TTL_MINUTES || 5
  } minutes. Didn't request this? You can ignore this email.`;
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:420px;margin:auto;padding:24px;background:#0B0F14;color:#E8EDF2;border-radius:12px">
      <p style="letter-spacing:2px;font-size:12px;color:#7C8B9B;text-transform:uppercase;margin:0 0 12px">ABTalks · sign-in code</p>
      <p style="font-size:32px;font-weight:700;letter-spacing:6px;margin:0 0 16px;color:#FF8A3D">${code}</p>
      <p style="font-size:14px;color:#7C8B9B;margin:0">Expires in ${
        process.env.OTP_TTL_MINUTES || 5
      } minutes. Didn't request this? Ignore this email.</p>
    </div>`;

  if (transporter && smtpReady) {
    try {
      await transporter.sendMail({
        from: `"${process.env.OTP_FROM_NAME || "ABTalks"}" <${process.env.SMTP_USER}>`,
        to: email,
        subject,
        text,
        html,
      });
      return { delivered: true, channel: "email" };
    } catch (err) {
      console.error(`[mailer] Failed to send OTP to ${email}, falling back to console:`, err.message);
    }
  }

  // Fallback: dev-mode console delivery (also acts as a safety net in prod
  // if the mail provider is briefly down, so signup/login never 500s).
  console.log(`\n[mailer] (console fallback) OTP for ${email}: ${code}\n`);
  return { delivered: false, channel: "console" };
}
