import express from "express";
import Student from "../models/Student.js";
import { dbConnected } from "../config/db.js";
import { memoryStore } from "../utils/memoryStore.js";
import { optionalAuth } from "../utils/authMiddleware.js";

const router = express.Router();

const DEMO_EMAIL = "demo.student@abtalks.in";

// A realistic, non-empty default so /dashboard always renders something
// meaningful even for a brand-new visitor with no account yet.
function demoStudent() {
  const submissions = [];
  for (let d = 1; d <= 11; d++) {
    // Day 4 was missed on purpose, to show the "missed day" edge case.
    submissions.push({
      day: d,
      githubUrl: d === 4 ? "" : `https://github.com/riya-dev/abtalks-day-${d}`,
      linkedinUrl: d === 4 ? "" : `https://linkedin.com/posts/riya-dev-day-${d}`,
      status: d === 4 ? "missed" : "submitted",
      submittedAt: d === 4 ? null : new Date(Date.now() - (12 - d) * 86400000),
    });
  }
  return {
    name: "Riya Sharma",
    email: DEMO_EMAIL,
    college: "COEP Technological University",
    track: "Full Stack",
    startDate: new Date(Date.now() - 11 * 86400000),
    currentDay: 12,
    currentStreak: 7,
    longestStreak: 7,
    totalSubmitted: 10,
    totalMissed: 1,
    badges: ["7-Day Streak", "First Commit", "Halfway Hustler"],
    submissions,
  };
}

function computeStanding(student) {
  const completion = Math.round((student.totalSubmitted / 60) * 100);
  let title = "Getting started";
  if (student.currentStreak >= 30) title = "Unstoppable";
  else if (student.currentStreak >= 14) title = "On fire";
  else if (student.currentStreak >= 7) title = "Building momentum";
  else if (student.currentStreak >= 1) title = "Warming up";
  else title = "Day zero";
  return { completion, title };
}

// GET /api/student/me?email=...
router.get("/me", optionalAuth, async (req, res) => {
  try {
    const email = (req.email || "").toLowerCase();
    let student = null;

    if (email && email !== "new") {
      if (dbConnected) {
        student = await Student.findOne({ email });
      } else {
        student = memoryStore.getStudent(email);
      }
    }

    // New / unknown student → the genuine "first day, zero streak" state.
    if (email && !student) {
      student = {
        name: email.split("@")[0],
        email,
        college: "",
        track: "Full Stack",
        startDate: new Date(),
        currentDay: 1,
        currentStreak: 0,
        longestStreak: 0,
        totalSubmitted: 0,
        totalMissed: 0,
        badges: [],
        submissions: [],
      };
    }

    // No email at all (unauthenticated preview) → show demo data so the
    // dashboard route is always screenshot-able and understandable.
    if (!student) student = demoStudent();

    const standing = computeStanding(student);
    return res.json({ ok: true, student, standing, source: dbConnected ? "mongodb" : "mock" });
  } catch (err) {
    console.error("[student] /me error:", err.message);
    // Never fail the dashboard hard — degrade to demo data instead.
    const student = demoStudent();
    return res.json({ ok: true, student, standing: computeStanding(student), source: "fallback" });
  }
});

// GET /api/student/leaderboard — small mocked leaderboard for the "standing" widget
router.get("/leaderboard", async (_req, res) => {
  const board = [
    { name: "Aarav Mehta", streak: 44, track: "Full Stack" },
    { name: "Priya Nair", streak: 38, track: "Backend/DSA" },
    { name: "Riya Sharma", streak: 7, track: "Full Stack" },
    { name: "Kunal Bose", streak: 5, track: "Frontend" },
  ];
  return res.json({ ok: true, leaderboard: board });
});

export default router;
