import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Check,
  ChevronRight,
  Circle,
  Clock,
  ExternalLink,
  Flame,
  Github,
  User,
} from "lucide-react";

import BottomNav from "../components/BottomNav.jsx";
import CommitStrip from "../components/CommitStrip.jsx";
import Logo from "../components/Logo.jsx";
import StreakFlame from "../components/StreakFlame.jsx";
import { api } from "../lib/api.js";

/* =========================================================
   Small reusable UI pieces
========================================================= */

function SectionLabel({ children, action }) {
  return (
    <div className="flex items-center justify-between gap-4 mb-3">
      <h2 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-muted">
        {children}
      </h2>

      {action}
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="min-w-0">
      <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-ink2">
        {value}
      </p>

      <p className="mt-0.5 text-[10px] sm:text-[11px] text-muted uppercase tracking-wide">
        {label}
      </p>
    </div>
  );
}

function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-lg bg-surface-line/70 ${className}`}
    />
  );
}

/* =========================================================
   Dashboard
========================================================= */

export default function Dashboard() {
  const [student, setStudent] = useState(null);
  const [standing, setStanding] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
   const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    async function loadDashboard() {
      try {
        const [me, board] = await Promise.all([
          api.getMe(),
          api.getLeaderboard(),
        ]);

        if (!mounted) return;

        setStudent(me.student);
        setStanding(me.standing);
        setLeaderboard(board.leaderboard || []);
        if (!me.student) {
          // No student — require login to view the dashboard.
          navigate("/login");
          return;
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      mounted = false;
    };
  }, []);

  /* =======================================================
     Loading
  ======================================================= */

  const recentSubmissions = useMemo(() => {
    return [...(student?.submissions || [])]
      .filter((item) => item.status === "submitted")
      .sort((a, b) => b.day - a.day)
      .slice(0, 3);
  }, [student?.submissions]);

  if (loading || !student) {
    return (
      <div className="min-h-screen bg-ember/8 text-ink2">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <header className="flex h-16 items-center justify-between">
            <Logo />

            <Skeleton className="h-9 w-9 rounded-full" />
          </header>

          <main className="pb-28 pt-4 sm:pt-8">
            <Skeleton className="h-7 w-40" />
            <Skeleton className="mt-3 h-5 w-64" />

            <div className="mt-7 grid gap-4 lg:grid-cols-[1.45fr_0.55fr]">
              <Skeleton className="min-h-[280px] rounded-3xl" />
              <Skeleton className="min-h-[280px] rounded-3xl" />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
            </div>
          </main>
        </div>

        <BottomNav />
      </div>
    );
  }

  /* =======================================================
     Derived data
  ======================================================= */

  const currentDay = Number(student.currentDay || 1);

  const totalDays = 60;

  const submitted = Number(student.totalSubmitted || 0);

  const missed = Number(student.totalMissed || 0);

  const completion = Math.min(100, Math.round((submitted / totalDays) * 100));

  const remainingDays = Math.max(0, totalDays - currentDay);

  const currentSubmission = student.submissions?.find(
    (item) => item.day === currentDay,
  );

  const currentTask = api.getChallengeDay(currentDay) || api.getChallengeDay(1);

  const isCurrentDaySubmitted = currentSubmission?.status === "submitted";

  const isCurrentDayMissed = currentSubmission?.status === "missed";

  const studentRank =
    leaderboard.findIndex((person) => person.name === student.name) + 1;

  const rank = studentRank > 0 ? studentRank : "—";

  /* =======================================================
     Header
  ======================================================= */

  return (
    <div className="min-h-screen overflow-x-hidden bg-ember/8 text-ink2">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* -------------------------------------------------
            Header
        ------------------------------------------------- */}

        <header className="flex h-16 items-center justify-between">
          <Logo />

          <a
            href="#profile"
            aria-label="Open profile"
            className="group flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-surface-line bg-surface transition-colors hover:border-signal"
          >
            <User className="h-4 w-4 text-muted transition-colors group-hover:text-ink2" />
          </a>
        </header>

        {/* -------------------------------------------------
            Main
        ------------------------------------------------- */}

        <main className="pb-28 pt-3 sm:pb-12 sm:pt-7">
          {/* =================================================
              Greeting
          ================================================= */}

          <section className="mb-6 sm:mb-8">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ember">
              Day {currentDay} of {totalDays}
            </p>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-ink2 sm:text-3xl lg:text-4xl">
                  Keep building,{" "}
                  <span className="text-ember">
                    {student.name?.split(" ")[0] || "builder"}.
                  </span>
                </h1>

                <p className="mt-1.5 max-w-xl text-sm leading-6 text-muted">
                  One day. One build. One public proof of work.
                </p>
              </div>

              <div className="hidden shrink-0 items-center gap-2 rounded-full border border-surface-line bg-surface/70 px-3 py-1.5 text-xs text-muted sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-commit" />
                {student.track || "Full Stack"}
              </div>
            </div>
          </section>

          {/* =================================================
              Hero grid
          ================================================= */}

          <section className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,0.7fr)]">
            {/* ------------------------------------------------
                Today's challenge — primary hero
            ------------------------------------------------ */}

            <article className="relative min-w-0 overflow-hidden rounded-3xl border border-surface-line bg-surface p-5 shadow-soft sm:p-7">
              {/* decorative glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-ember/10 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-ember/20 bg-ember/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ember">
                      <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                      Today's build
                    </div>

                    <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
                      Challenge {currentDay.toString().padStart(2, "0")}
                    </p>

                    <h2 className="mt-1.5 max-w-2xl font-display text-2xl font-bold leading-tight tracking-tight text-ink2 sm:text-3xl lg:text-4xl">
                      {currentTask?.title}
                    </h2>
                  </div>

                  <div className="hidden shrink-0 sm:block">
                    <StreakFlame streak={student.currentStreak} size="lg" />
                  </div>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-[15px]">
                  {currentTask?.brief}
                </p>

                {/* Task metadata */}

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {currentTask?.estMinutes || 60} min
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-xs text-muted">
                    <Circle className="h-3 w-3 fill-current" />
                    {student.track || "Full Stack"}
                  </span>
                </div>

                {/* CTA */}

                <Link
                  to={`/day/${currentDay}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-5 py-3.5 text-sm font-semibold text-ink shadow-glow transition-all hover:bg-ember-soft hover:shadow-none sm:w-auto"
                >
                  {isCurrentDaySubmitted
                    ? "Review today's build"
                    : "Start today's build"}

                  <ArrowRight className="h-4 w-4" />
                </Link>

                {isCurrentDayMissed && (
                  <p className="mt-3 text-xs text-danger">
                    This day was missed. You can still review the task and
                    continue your challenge.
                  </p>
                )}
              </div>
            </article>

            {/* ------------------------------------------------
                Streak card
            ------------------------------------------------ */}

            <article className="relative min-w-0 overflow-hidden rounded-3xl border border-surface-line bg-surface p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                  Current streak
                </p>

                <Flame
                  className="h-5 w-5 text-ember"
                  fill="currentColor"
                  strokeWidth={0}
                />
              </div>

              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-5xl font-bold tracking-tight text-ink2 sm:text-6xl">
                  {student.currentStreak}
                </span>

                <span className="mb-2 text-sm text-muted">days</span>
              </div>

              <p className="mt-2 max-w-[220px] text-sm leading-5 text-muted">
                {student.currentStreak === 0
                  ? "Your next submission starts a new streak."
                  : "Keep showing up. Consistency is the real skill."}
              </p>

              {/* streak visual */}

              <div className="mt-6">
                <CommitStrip
                  submissions={student.submissions}
                  currentDay={currentDay}
                  totalDays={totalDays}
                  size="sm"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-muted">
                <span>Day 1</span>
                <span>Day {totalDays}</span>
              </div>
            </article>
          </section>

          {/* =================================================
              Stats
          ================================================= */}

          <section className="mt-4 grid grid-cols-3 divide-x divide-surface-line overflow-hidden rounded-2xl border border-surface-line bg-surface">
            <div className="min-w-0 px-3 py-4 sm:px-5">
              <Stat value={submitted} label="Shipped" />
            </div>

            <div className="min-w-0 px-3 py-4 sm:px-5">
              <Stat value={`${completion}%`} label="Complete" />
            </div>

            <div className="min-w-0 px-3 py-4 sm:px-5">
              <Stat value={missed} label="Missed" />
            </div>
          </section>

          {/* =================================================
              Journey + Standing
          ================================================= */}

          <section className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)]">
            {/* ------------------------------------------------
                Journey
            ------------------------------------------------ */}

            <div className="min-w-0">
              <SectionLabel
                action={
                  <span className="text-[11px] text-muted">
                    {submitted}/{totalDays} shipped
                  </span>
                }
              >
                Your 60-day journey
              </SectionLabel>

              <div className="overflow-hidden rounded-2xl border border-surface-line bg-surface p-4 sm:p-5">
                <CommitStrip
                  submissions={student.submissions}
                  currentDay={currentDay}
                  totalDays={totalDays}
                  size="md"
                />

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-[2px] bg-commit" />
                    Shipped
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-[2px] bg-ember" />
                    Today
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-[2px] bg-danger/40" />
                    Missed
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <i className="h-2 w-2 rounded-[2px] bg-surface-line" />
                    Upcoming
                  </span>
                </div>

                {/* Progress line */}

                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="text-muted">Challenge progress</span>

                    <span className="font-mono text-ink2">{completion}%</span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-ink">
                    <div
                      className="h-full rounded-full bg-ember transition-all duration-700"
                      style={{
                        width: `${completion}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------
                Standing
            ------------------------------------------------ */}

            <div id="standing" className="min-w-0">
              <SectionLabel
                action={
                  <span className="text-[11px] text-muted">All tracks</span>
                }
              >
                Standing
              </SectionLabel>

              <div className="overflow-hidden rounded-2xl border border-surface-line bg-surface">
                {leaderboard.slice(0, 4).map((person, index) => {
                  const isMe = person.name === student.name;

                  return (
                    <div
                      key={`${person.name}-${index}`}
                      className={`flex items-center gap-3 border-b border-surface-line px-4 py-3 last:border-b-0 ${
                        isMe ? "bg-ember/5" : ""
                      }`}
                    >
                      <span className="w-5 text-center font-mono text-[10px] text-muted">
                        {index + 1}
                      </span>

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-ink2">
                        {person.name
                          ?.split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-ink2">
                          {person.name}
                          {isMe && (
                            <span className="ml-1.5 text-[9px] text-ember">
                              YOU
                            </span>
                          )}
                        </p>

                        <p className="truncate text-[10px] text-muted">
                          {person.track}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="font-mono text-xs font-semibold text-ink2">
                          {person.streak}
                        </p>

                        <p className="text-[9px] text-muted">streak</p>
                      </div>
                    </div>
                  );
                })}

                <div className="flex items-center justify-between px-4 py-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                    <Award className="h-3.5 w-3.5" />
                    Your position
                  </span>

                  <span className="font-mono text-xs font-semibold text-ember">
                    #{rank}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* =================================================
              Proof timeline
          ================================================= */}

          <section className="mt-8">
            <SectionLabel
              action={
                <span className="text-[11px] text-muted">Latest work</span>
              }
            >
              Proof timeline
            </SectionLabel>

            <div className="overflow-hidden rounded-2xl border border-surface-line bg-surface">
              {recentSubmissions.length > 0 ? (
                recentSubmissions.map((submission, index) => {
                  const task = api.getChallengeDay(submission.day);

                  return (
                    <div
                      key={submission.day}
                      className="group flex items-center gap-3 border-b border-surface-line px-4 py-4 last:border-b-0 sm:px-5"
                    >
                      {/* timeline indicator */}

                      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-commit/30 bg-commit/10">
                        <Check className="h-4 w-4 text-commit" />

                        {index < recentSubmissions.length - 1 && (
                          <span className="absolute left-1/2 top-full h-4 w-px -translate-x-1/2 bg-surface-line sm:hidden" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-muted">
                            DAY {submission.day.toString().padStart(2, "0")}
                          </span>

                          <span className="h-1 w-1 rounded-full bg-surface-line" />

                          <span className="text-[10px] text-commit">
                            Shipped
                          </span>
                        </div>

                        <p className="mt-1 truncate text-sm font-medium text-ink2">
                          {task?.title || `Challenge Day ${submission.day}`}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {submission.githubUrl && (
                          <a
                            href={submission.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Day ${submission.day} GitHub`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-muted transition-colors hover:text-ink2"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                        )}

                        <Link
                          to={`/day/${submission.day}`}
                          aria-label={`Open day ${submission.day}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-muted transition-colors hover:text-ink2"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="px-5 py-8 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-ink">
                    <Github className="h-4 w-4 text-muted" />
                  </div>

                  <p className="mt-3 text-sm font-medium text-ink2">
                    Your proof will appear here
                  </p>

                  <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-muted">
                    Complete your first challenge and your GitHub proof will
                    become part of your timeline.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* =================================================
              Milestone
          ================================================= */}

          <section className="mt-8 grid gap-4 sm:grid-cols-2">
            {/* Next milestone */}

            <article className="relative overflow-hidden rounded-2xl border border-surface-line bg-surface p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember/10">
                  <Award className="h-4 w-4 text-ember" />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Next milestone
                  </p>

                  <h3 className="mt-1 text-sm font-semibold text-ink2">
                    {currentDay < 15
                      ? "15-Day Builder"
                      : currentDay < 30
                        ? "30-Day Builder"
                        : currentDay < 45
                          ? "45-Day Builder"
                          : "60-Day Finisher"}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    {currentDay < 15
                      ? `${15 - currentDay} more days to unlock it.`
                      : currentDay < 30
                        ? `${30 - currentDay} more days to unlock it.`
                        : currentDay < 45
                          ? `${45 - currentDay} more days to unlock it.`
                          : `${60 - currentDay} more days to finish.`}
                  </p>
                </div>
              </div>
            </article>

            {/* Profile */}

            <article
              id="profile"
              className="relative overflow-hidden rounded-2xl border border-surface-line bg-surface p-5"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink">
                  <User className="h-4 w-4 text-muted" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Your profile
                  </p>

                  <h3 className="mt-1 truncate text-sm font-semibold text-ink2">
                    {student.name || "Complete your profile"}
                  </h3>

                  <p className="mt-1 truncate text-xs text-muted">
                    {student.college || "College not added"}
                  </p>
                </div>

                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted" />
              </div>
            </article>
          </section>

          {/* -------------------------------------------------
              Desktop-only footer context
          ------------------------------------------------- */}

          <div className="mt-10 hidden items-center justify-between border-t border-surface-line pt-5 text-[10px] text-muted sm:flex">
            <span>ABTalks · 60 Day Coding Challenge</span>

            <span>
              {remainingDays > 0
                ? `${remainingDays} days remaining`
                : "Challenge complete"}
            </span>
          </div>
        </main>
      </div>

      {/* Mobile navigation */}
      <BottomNav />
    </div>
  );
}
