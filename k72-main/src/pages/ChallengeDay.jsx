import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Loader2,
  LockKeyhole,
  Send,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

import BottomNav from "../components/BottomNav.jsx";
import Logo from "../components/Logo.jsx";
import StreakFlame from "../components/StreakFlame.jsx";
import { api } from "../lib/api.js";

/* =========================================================
   Small reusable components
========================================================= */

function FieldLabel({ children, optional = false }) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3">
      <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
        {children}
      </label>

      {optional && <span className="text-[10px] text-muted">Optional</span>}
    </div>
  );
}

function StatusBadge({ children, type = "default" }) {
  const styles = {
    default: "border-surface-line bg-surface text-muted",

    today: "border-ember/20 bg-ember/10 text-ember",

    submitted: "border-commit/20 bg-commit/10 text-commit",

    missed: "border-danger/20 bg-danger/10 text-danger",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${styles[type]}`}
    >
      {children}
    </span>
  );
}

function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-surface-line/70 ${className}`}
    />
  );
}

/* =========================================================
   Challenge Day
========================================================= */

export default function ChallengeDay() {
  const { n } = useParams();

  const dayNumber = Number(n);

  const [task, setTask] = useState(null);
  const [submission, setSubmission] = useState(null);
  const [student, setStudent] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* =======================================================
     Load challenge
  ======================================================= */

  useEffect(() => {
    let mounted = true;

    async function loadDay() {
      setLoading(true);
      setError("");

      try {
        const [dayResponse, meResponse] = await Promise.all([
          api.getDay(dayNumber),
          api.getMe(),
        ]);

        if (!mounted) return;

        if (!dayResponse.ok || !dayResponse.task) {
          setError("This challenge day doesn't exist.");

          setTask(null);
          return;
        }

        setTask(dayResponse.task);
        setSubmission(dayResponse.submission || null);

        setStudent(meResponse.student || null);

        /*
         * If a previous submission exists,
         * populate the form so the student can
         * review/edit it.
         */

        if (dayResponse.submission) {
          setGithubUrl(dayResponse.submission.githubUrl || "");

          setLinkedinUrl(dayResponse.submission.linkedinUrl || "");

          setLiveUrl(dayResponse.submission.liveUrl || "");
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "Couldn't load this challenge.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    if (Number.isFinite(dayNumber) && dayNumber >= 1 && dayNumber <= 60) {
      loadDay();
    } else {
      setLoading(false);
      setError("Challenge days run from Day 1 to Day 60.");
    }

    return () => {
      mounted = false;
    };
  }, [dayNumber]);

  /* =======================================================
     Derived state
  ======================================================= */

  const currentDay = Number(student?.currentDay || dayNumber);

  const isToday = currentDay === dayNumber;

  const isFuture = dayNumber > currentDay;

  const isPast = dayNumber < currentDay;

  const isSubmitted = submission?.status === "submitted";

  const isMissed = submission?.status === "missed";

  const canSubmit = !isFuture && !isSubmitted;

  const completionLabel = useMemo(() => {
    if (isSubmitted) return "Submitted";
    if (isMissed) return "Missed";
    if (isToday) return "Today's challenge";
    if (isPast) return "Previous challenge";
    return "Upcoming challenge";
  }, [isSubmitted, isMissed, isToday, isPast]);

  /* =======================================================
     Submit
  ======================================================= */

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!githubUrl.trim()) {
      setError("Add your GitHub repository or commit URL.");
      return;
    }

    if (!linkedinUrl.trim()) {
      setError("Add the LinkedIn post showing your work.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await api.submitDay(dayNumber, {
        githubUrl: githubUrl.trim(),
        linkedinUrl: linkedinUrl.trim(),
        liveUrl: liveUrl.trim(),
      });

      setSubmission(
        response.submission || {
          day: dayNumber,
          githubUrl: githubUrl.trim(),
          linkedinUrl: linkedinUrl.trim(),
          liveUrl: liveUrl.trim(),
          status: "submitted",
          submittedAt: new Date().toISOString(),
        },
      );

      setSuccess(
        response.message ||
          "Day submitted successfully. Keep the streak alive.",
      );
    } catch (err) {
      setError(err.message || "Couldn't submit this challenge.");
    } finally {
      setSubmitting(false);
    }
  }

  /* =======================================================
     Loading
  ======================================================= */

  if (loading) {
    return (
      <div className="min-h-screen bg-ink text-ink2">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <header className="flex h-16 items-center justify-between">
            <Link to="/dashboard">
              <Logo />
            </Link>

            <Skeleton className="h-9 w-9 rounded-full" />
          </header>

          <main className="pb-28 pt-5 sm:pb-12 sm:pt-10">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="mt-4 h-10 w-full max-w-2xl" />
            <Skeleton className="mt-3 h-5 w-full max-w-xl" />

            <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(340px,0.75fr)]">
              <Skeleton className="min-h-[520px] rounded-3xl" />
              <Skeleton className="min-h-[520px] rounded-3xl" />
            </div>
          </main>
        </div>

        <BottomNav />
      </div>
    );
  }

  /* =======================================================
     Invalid day
  ======================================================= */

  if (!task) {
    return (
      <div className="min-h-screen bg-ink text-ink2">
        <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5">
          <header className="flex h-16 items-center">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 text-xs text-muted hover:text-ink2"
            >
              <ArrowLeft className="h-4 w-4" />
              Dashboard
            </Link>
          </header>

          <main className="flex flex-1 flex-col items-center justify-center pb-24 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-danger/10">
              <TriangleAlert className="h-6 w-6 text-danger" />
            </div>

            <h1 className="mt-5 font-display text-2xl font-bold text-ink2">
              Challenge not found
            </h1>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              {error || "This challenge day is not available."}
            </p>

            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-ember px-5 py-3 text-sm font-semibold text-ink"
            >
              Back to dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </main>
        </div>

        <BottomNav />
      </div>
    );
  }

  /* =======================================================
     Main
  ======================================================= */

  return (
    <div className="min-h-screen overflow-x-hidden bg-ink text-ink2">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* =================================================
            Header
        ================================================= */}

        <header className="flex h-16 items-center justify-between">
          <Link to="/dashboard" className="inline-flex items-center gap-2">
            <Logo />
          </Link>

          <div className="hidden items-center gap-4 sm:flex">
            {student && <StreakFlame streak={student.currentStreak || 0} />}

            <Link
              to="/dashboard"
              className="text-xs font-medium text-muted transition-colors hover:text-ink2"
            >
              Dashboard
            </Link>
          </div>
        </header>

        {/* =================================================
            Main content
        ================================================= */}

        <main className="pb-28 pt-4 sm:pb-12 sm:pt-8">
          {/* -------------------------------------------------
              Back
          ------------------------------------------------- */}

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink2"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to dashboard
          </Link>

          {/* -------------------------------------------------
              Challenge heading
          ------------------------------------------------- */}

          <section className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              {isSubmitted ? (
                <StatusBadge type="submitted">
                  <CheckCircle2 className="h-3 w-3" />
                  Submitted
                </StatusBadge>
              ) : isMissed ? (
                <StatusBadge type="missed">
                  <TriangleAlert className="h-3 w-3" />
                  Missed
                </StatusBadge>
              ) : isToday ? (
                <StatusBadge type="today">
                  <Sparkles className="h-3 w-3" />
                  Today
                </StatusBadge>
              ) : isFuture ? (
                <StatusBadge>
                  <LockKeyhole className="h-3 w-3" />
                  Upcoming
                </StatusBadge>
              ) : (
                <StatusBadge>Previous day</StatusBadge>
              )}

              <span className="font-mono text-[10px] text-muted">
                DAY {dayNumber.toString().padStart(2, "0")} / 60
              </span>
            </div>

            <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.05] tracking-tight text-ink2 sm:text-4xl lg:text-5xl">
              {task.title}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted sm:text-base">
              {task.brief}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-line bg-surface px-3 py-1.5 text-[11px] text-muted">
                <Clock3 className="h-3.5 w-3.5" />
                {task.estMinutes || 60} min
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-surface-line bg-surface px-3 py-1.5 text-[11px] text-muted">
                {student?.track || "Full Stack"}
              </span>
            </div>
          </section>

          {/* =================================================
              Content grid
          ================================================= */}

          <section className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
            {/* =================================================
                LEFT — TASK
            ================================================= */}

            <div className="min-w-0 space-y-5">
              {/* ------------------------------------------------
                  What to build
              ------------------------------------------------ */}

              <article className="rounded-3xl border border-surface-line bg-surface p-5 sm:p-7">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ember/10">
                    <Sparkles className="h-4 w-4 text-ember" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      What you're building
                    </p>

                    <h2 className="mt-1 text-base font-semibold text-ink2">
                      Make the idea work
                    </h2>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-muted">
                  {task.brief}
                </p>

                {/* ------------------------------------------------
                    Checklist
                ------------------------------------------------ */}

                {task.checklist?.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Definition of done
                    </p>

                    <div className="space-y-2">
                      {task.checklist.map((item, index) => (
                        <div
                          key={`${item}-${index}`}
                          className="flex items-start gap-3 rounded-xl border border-surface-line bg-ink/50 px-3.5 py-3"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-surface-line text-[9px] font-mono text-muted">
                            {index + 1}
                          </span>

                          <span className="text-sm leading-5 text-ink2">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>

              {/* ------------------------------------------------
                  Resources
              ------------------------------------------------ */}

              {task.resources?.length > 0 && (
                <article className="rounded-2xl border border-surface-line bg-surface p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <Info className="h-4 w-4 text-muted" />

                    <h2 className="text-sm font-semibold text-ink2">
                      Helpful resources
                    </h2>
                  </div>

                  <div className="mt-4 divide-y divide-surface-line">
                    {task.resources.map((resource, index) => (
                      <a
                        key={`${resource.label}-${index}`}
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 py-3.5 first:pt-0 last:pb-0"
                      >
                        <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink2">
                          {resource.label}
                        </span>

                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted" />
                      </a>
                    ))}
                  </div>
                </article>
              )}

              {/* ------------------------------------------------
                  Previous submission
              ------------------------------------------------ */}

              {isSubmitted && (
                <article className="rounded-2xl border border-commit/20 bg-commit/5 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-commit/10">
                      <CheckCircle2 className="h-4 w-4 text-commit" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink2">
                        You shipped this day.
                      </p>

                      <p className="mt-1 text-xs leading-5 text-muted">
                        Your proof of work is already recorded.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {submission.githubUrl && (
                      <a
                        href={submission.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-medium text-ink2"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                        <ExternalLink className="h-3 w-3 text-muted" />
                      </a>
                    )}

                    {submission.linkedinUrl && (
                      <a
                        href={submission.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-medium text-ink2"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn
                        <ExternalLink className="h-3 w-3 text-muted" />
                      </a>
                    )}

                    {submission.liveUrl && (
                      <a
                        href={submission.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-xs font-medium text-ink2"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live build
                      </a>
                    )}
                  </div>
                </article>
              )}
            </div>

            {/* =================================================
                RIGHT — SUBMISSION
            ================================================= */}

            <aside className="min-w-0">
              <div className="lg:sticky lg:top-6">
                <div className="overflow-hidden rounded-3xl border border-surface-line bg-surface">
                  {/* ------------------------------------------------
                      Submit header
                  ------------------------------------------------ */}

                  <div className="border-b border-surface-line p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                          Proof of work
                        </p>

                        <h2 className="mt-1 text-xl font-bold tracking-tight text-ink2">
                          Ship it.
                        </h2>

                        <p className="mt-1.5 text-xs leading-5 text-muted">
                          Show the world what you built today.
                        </p>
                      </div>

                      <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-ember/10 sm:flex">
                        <Send className="h-4 w-4 text-ember" />
                      </div>
                    </div>
                  </div>

                  {/* ------------------------------------------------
                      Form
                  ------------------------------------------------ */}

                  <form onSubmit={handleSubmit} className="p-5 sm:p-6">
                    {/* GitHub */}

                    <div>
                      <FieldLabel>GitHub repository / commit</FieldLabel>

                      <div className="relative">
                        <Github className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />

                        <input
                          type="url"
                          value={githubUrl}
                          onChange={(event) => setGithubUrl(event.target.value)}
                          disabled={!canSubmit || submitting}
                          placeholder="https://github.com/you/project/commit/..."
                          className="w-full rounded-xl border border-surface-line bg-ink py-3.5 pl-10 pr-3 text-xs text-ink2 placeholder:text-muted/70 outline-none transition-colors focus:border-signal disabled:cursor-not-allowed disabled:opacity-50"
                        />
                      </div>

                      <p className="mt-1.5 text-[10px] leading-4 text-muted">
                        A public commit lets recruiters see the actual work.
                      </p>
                    </div>

                    {/* LinkedIn */}

                    <div className="mt-5">
                      <FieldLabel>LinkedIn post</FieldLabel>

                      <div className="relative">
                        <Linkedin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />

                        <input
                          type="url"
                          value={linkedinUrl}
                          onChange={(event) =>
                            setLinkedinUrl(event.target.value)
                          }
                          disabled={!canSubmit || submitting}
                          placeholder="https://linkedin.com/posts/..."
                          className="w-full rounded-xl border border-surface-line bg-ink py-3.5 pl-10 pr-3 text-xs text-ink2 placeholder:text-muted/70 outline-none transition-colors focus:border-signal disabled:cursor-not-allowed disabled:opacity-50"
                        />
                      </div>

                      <p className="mt-1.5 text-[10px] leading-4 text-muted">
                        Share what you learned, not just the link.
                      </p>
                    </div>

                    {/* Live URL */}

                    <div className="mt-5">
                      <FieldLabel optional>Live deployment URL</FieldLabel>

                      <div className="relative">
                        <ExternalLink className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />

                        <input
                          type="url"
                          value={liveUrl}
                          onChange={(event) => setLiveUrl(event.target.value)}
                          disabled={!canSubmit || submitting}
                          placeholder="https://your-project.vercel.app"
                          className="w-full rounded-xl border border-surface-line bg-ink py-3.5 pl-10 pr-3 text-xs text-ink2 placeholder:text-muted/70 outline-none transition-colors focus:border-signal disabled:cursor-not-allowed disabled:opacity-50"
                        />
                      </div>
                    </div>

                    {/* Error */}

                    {error && (
                      <div className="mt-5 flex items-start gap-2 rounded-xl border border-danger/20 bg-danger/5 p-3">
                        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" />

                        <p className="text-xs leading-5 text-danger">{error}</p>
                      </div>
                    )}

                    {/* Success */}

                    {success && (
                      <div className="mt-5 flex items-start gap-2 rounded-xl border border-commit/20 bg-commit/5 p-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-commit" />

                        <p className="text-xs leading-5 text-commit">
                          {success}
                        </p>
                      </div>
                    )}

                    {/* Submit */}

                    <button
                      type="submit"
                      disabled={!canSubmit || submitting}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ember px-5 py-3.5 text-sm font-semibold text-ink shadow-glow transition-all hover:bg-ember-soft hover:shadow-none disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving proof...
                        </>
                      ) : isSubmitted ? (
                        <>
                          <Check className="h-4 w-4" />
                          Already submitted
                        </>
                      ) : isFuture ? (
                        <>
                          <LockKeyhole className="h-4 w-4" />
                          Available on Day {dayNumber}
                        </>
                      ) : (
                        <>
                          Submit Day {dayNumber}
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    {/* Trust note */}

                    <div className="mt-4 flex items-start gap-2 text-[10px] leading-4 text-muted">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />

                      <p>
                        Your proof becomes part of your public learning streak.
                      </p>
                    </div>
                  </form>
                </div>

                {/* ------------------------------------------------
                    Mini challenge context
                ------------------------------------------------ */}

                <div className="mt-4 rounded-2xl border border-surface-line bg-surface p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                      Challenge progress
                    </span>

                    <span className="font-mono text-[10px] text-ink2">
                      Day {dayNumber} / 60
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink">
                    <div
                      className="h-full rounded-full bg-ember"
                      style={{
                        width: `${Math.min(100, (dayNumber / 60) * 100)}%`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-[9px] text-muted">
                    <span>Start</span>
                    <span>{Math.round((dayNumber / 60) * 100)}%</span>
                    <span>Finish</span>
                  </div>
                </div>
              </div>
            </aside>
          </section>

          {/* =================================================
              Previous / next navigation
          ================================================= */}

          <section className="mt-8 flex flex-col gap-3 border-t border-surface-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Keep going
              </p>

              <p className="mt-1 text-xs text-muted">
                {dayNumber < 60
                  ? `Next up: Day ${dayNumber + 1}`
                  : "You reached the final challenge."}
              </p>
            </div>

            <div className="flex w-full gap-2 sm:w-auto">
              {dayNumber > 1 && (
                <Link
                  to={`/day/${dayNumber - 1}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-surface-line bg-surface px-4 py-3 text-xs font-medium text-ink2 transition-colors hover:border-signal sm:flex-none"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </Link>
              )}

              {dayNumber < 60 && (
                <Link
                  to={`/day/${dayNumber + 1}`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-surface px-4 py-3 text-xs font-medium text-ink2 transition-colors hover:bg-surface-line sm:flex-none"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </section>
        </main>
      </div>

      {/* Mobile bottom navigation */}

      <BottomNav />
    </div>
  );
}
