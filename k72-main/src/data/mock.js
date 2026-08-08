import { challengeDays } from "./challengeDays.js";


/*
 * =========================================================
 * DEMO STUDENT
 * =========================================================
 *
 * currentDay is the student's current position.
 *
 * Change this ONE value to test different days:
 *
 * currentDay: 1
 * currentDay: 12
 * currentDay: 24
 * currentDay: 60
 *
 * The dashboard and challenge page will then use
 * the corresponding challenge task.
 */

export const demoStudent = {
  name: "Riya Sharma",
  email: "demo.student@abtalks.in",
  college: "COEP Technological University",
  track: "Full Stack",

  currentDay: 12,

  currentStreak: 7,
  longestStreak: 7,

  totalSubmitted: 10,
  totalMissed: 1,

  badges: [
    "First Commit",
    "7-Day Streak",
    "10 Days Shipped",
  ],

  submissions: Array.from({ length: 11 }, (_, i) => {
    const day = i + 1;
    const missed = day === 4;

    return {
      day,

      githubUrl: missed
        ? ""
        : `https://github.com/riya-dev/abtalks-day-${day}`,

      linkedinUrl: missed
        ? ""
        : `https://linkedin.com/posts/riya-dev-day-${day}`,

      status: missed
        ? "missed"
        : "submitted",

      submittedAt: missed
        ? null
        : `2026-08-${String(day + 1).padStart(2, "0")}T22:30:00.000Z`,
    };
  }),
};


/*
 * =========================================================
 * DEMO LEADERBOARD
 * =========================================================
 */

export const demoLeaderboard = [
  {
    name: "Aarav Mehta",
    streak: 44,
    track: "Full Stack",
  },

  {
    name: "Priya Nair",
    streak: 38,
    track: "Backend / DSA",
  },

  {
    name: "Riya Sharma",
    streak: 7,
    track: "Full Stack",
  },

  {
    name: "Kunal Bose",
    streak: 5,
    track: "Frontend",
  },
];


/*
 * =========================================================
 * CHALLENGE DAYS
 * =========================================================
 *
 * challengeDays.js contains the complete 60-day dataset.
 *
 * We re-export it here because api.js imports it from
 * mock.js.
 *
 * This gives us:
 *
 * challengeDays
 * demoDays
 *
 * Both point to the same dataset.
 */

export { challengeDays };

export const demoDays = challengeDays;

