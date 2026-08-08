import express from "express";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import Otp from "../models/Otp.js";
import Student from "../models/Student.js";
import { dbConnected } from "../config/db.js";
import { memoryStore } from "../utils/memoryStore.js";
import { sendOtpEmail } from "../utils/mailer.js";

const router = express.Router();

const otpLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Too many OTP requests. Wait a minute and try again." },
});

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

function generateOtp(len = 6) {
  const digits = "0123456789";
  let code = "";
  for (let i = 0; i < len; i++) code += digits[crypto.randomInt(0, 10)];
  return code;
}

function signToken(email) {
  return jwt.sign({ email }, process.env.JWT_SECRET || "dev-only-insecure-secret", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

// POST /api/auth/send-otp  { email }
router.post("/send-otp", otpLimiter, async (req, res) => {
  try {
    const email = (req.body?.email || "").trim().toLowerCase();
    if (!isValidEmail(email)) {
      return res.status(400).json({ ok: false, error: "Enter a valid email address." });
    }

    const otpLen = Number(process.env.OTP_LENGTH) || 6;
    const ttlMin = Number(process.env.OTP_TTL_MINUTES) || 5;
    const code = generateOtp(otpLen);
    const codeHash = await bcrypt.hash(code, 8);
    const expiresAt = new Date(Date.now() + ttlMin * 60 * 1000);

    if (dbConnected) {
      await Otp.deleteMany({ email });
      await Otp.create({ email, codeHash, attempts: 0, expiresAt });
    } else {
      memoryStore.setOtp(email, { codeHash, attempts: 0, expiresAt: expiresAt.getTime() });
    }

    const result = await sendOtpEmail(email, code);

    return res.json({
      ok: true,
      message: result.delivered
        ? `We've sent a ${otpLen}-digit code to ${email}.`
        : `Dev mode: SMTP isn't configured, so the code was printed to the server console instead of emailed.`,
      // Never leak the code in the response when real email delivery worked.
      devCode: result.delivered ? undefined : code,
      expiresInMinutes: ttlMin,
    });
  } catch (err) {
    console.error("[auth] send-otp error:", err.message);
    return res.status(500).json({ ok: false, error: "Could not send the code right now. Please try again." });
  }
});

// POST /api/auth/verify-otp  { email, code }
router.post("/verify-otp", async (req, res) => {
  try {
    const email = (req.body?.email || "").trim().toLowerCase();
    const code = (req.body?.code || "").trim();
    const maxAttempts = Number(process.env.OTP_MAX_ATTEMPTS) || 5;

    if (!isValidEmail(email) || !code) {
      return res.status(400).json({ ok: false, error: "Email and code are required." });
    }

    let record;
    if (dbConnected) {
      record = await Otp.findOne({ email }).sort({ createdAt: -1 });
    } else {
      record = memoryStore.getOtp(email);
    }

    if (!record) {
      return res.status(400).json({ ok: false, error: "Code expired or not found. Request a new one." });
    }
    if (record.attempts >= maxAttempts) {
      return res.status(429).json({ ok: false, error: "Too many incorrect attempts. Request a new code." });
    }

    const isMatch = await bcrypt.compare(code, record.codeHash);
    if (!isMatch) {
      if (dbConnected) {
        await Otp.updateOne({ _id: record._id }, { $inc: { attempts: 1 } });
      } else {
        record.attempts += 1;
        memoryStore.setOtp(email, record);
      }
      return res.status(400).json({ ok: false, error: "That code is incorrect." });
    }

    // Success — clear the OTP and upsert the student.
    if (dbConnected) {
      await Otp.deleteMany({ email });
      let student = await Student.findOne({ email });
      if (!student) {
        student = await Student.create({ email, name: email.split("@")[0] });
      }
      student.lastLoginAt = new Date();
      await student.save();
    } else {
      memoryStore.clearOtp(email);
      const existing = memoryStore.getStudent(email);
      memoryStore.upsertStudent(email, {
        name: existing?.name || email.split("@")[0],
        lastLoginAt: new Date(),
      });
    }

    const token = signToken(email);
    return res.json({ ok: true, token, email });
  } catch (err) {
    console.error("[auth] verify-otp error:", err.message);
    return res.status(500).json({ ok: false, error: "Could not verify the code right now. Please try again." });
  }
});

export default router;
