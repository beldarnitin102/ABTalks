import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Student from "../models/Student.js";
import { dbConnected } from "../config/db.js";
import { memoryStore } from "../utils/memoryStore.js";
import { optionalAuth } from "../utils/authMiddleware.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const mockDays = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/mockDays.json"), "utf-8"));

const router = express.Router();

const isGithubUrl = (u) => /^https?:\/\/(www\.)?github\.com\/.+/i.test(u || "");
const isLinkedinUrl = (u) => /^https?:\/\/(www\.)?linkedin\.com\/.+/i.test(u || "");

// GET /api/day/:n
router.get("/:n", optionalAuth, async (req, res) => {
  const n = Number(req.params.n);
  if (!Number.isInteger(n) || n < 1 || n > 60) {
    return res.status(400).json({ ok: false, error: "Day must be between 1 and 60." });
  }
  const task = mockDays.find((d) => d.day === n);

  let submission = null;
  const email = (req.email || "").toLowerCase();
  if (email) {
    let student = dbConnected ? await Student.findOne({ email }) : memoryStore.getStudent(email);
    if (student) {
      submission = (student.submissions || []).find((s) => s.day === n) || null;
    }
  }

  return res.json({ ok: true, task, submission });
});

// POST /api/day/:n/submit  { email, githubUrl, linkedinUrl, note }
router.post("/:n/submit", optionalAuth, async (req, res) => {
  try {
    const n = Number(req.params.n);
    if (!Number.isInteger(n) || n < 1 || n > 60) {
      return res.status(400).json({ ok: false, error: "Day must be between 1 and 60." });
    }
    const email = (req.email || "demo.student@abtalks.in").toLowerCase();
    const { githubUrl, linkedinUrl, note } = req.body || {};

    const errors = {};
    if (!isGithubUrl(githubUrl)) errors.githubUrl = "Enter a valid github.com repo or commit link.";
    if (!isLinkedinUrl(linkedinUrl)) errors.linkedinUrl = "Enter a valid linkedin.com post link.";
    if (Object.keys(errors).length) {
      return res.status(400).json({ ok: false, error: "Fix the highlighted fields.", fields: errors });
    }

    const entry = {
      day: n,
      githubUrl,
      linkedinUrl,
      note: note || "",
      status: "submitted",
      submittedAt: new Date(),
    };

    if (dbConnected) {
      let student = await Student.findOne({ email });
      if (!student) student = new Student({ email, name: email.split("@")[0] });
      const idx = student.submissions.findIndex((s) => s.day === n);
      if (idx >= 0) student.submissions[idx] = entry;
      else student.submissions.push(entry);

      student.totalSubmitted = student.submissions.filter((s) => s.status === "submitted").length;
      student.currentDay = Math.max(student.currentDay, n + 1);
      student.currentStreak = student.currentStreak + 1; // simplified streak logic for the mock
      student.longestStreak = Math.max(student.longestStreak, student.currentStreak);
      await student.save();
    } else {
      const existing = memoryStore.getStudent(email) || {
        email,
        name: email.split("@")[0],
        submissions: [],
        totalSubmitted: 0,
        currentDay: 1,
        currentStreak: 0,
        longestStreak: 0,
      };
      const submissions = existing.submissions || [];
      const idx = submissions.findIndex((s) => s.day === n);
      if (idx >= 0) submissions[idx] = entry;
      else submissions.push(entry);

      memoryStore.upsertStudent(email, {
        submissions,
        totalSubmitted: submissions.filter((s) => s.status === "submitted").length,
        currentDay: Math.max(existing.currentDay || 1, n + 1),
        currentStreak: (existing.currentStreak || 0) + 1,
        longestStreak: Math.max(existing.longestStreak || 0, (existing.currentStreak || 0) + 1),
      });
    }

    return res.json({ ok: true, message: "Submission recorded. Streak updated.", submission: entry });
  } catch (err) {
    console.error("[day] submit error:", err.message);
    return res.status(500).json({ ok: false, error: "Could not save your submission. Please try again." });
  }
});

export default router;
