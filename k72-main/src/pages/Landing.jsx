import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Flame,
  Github,
  Linkedin,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import Logo from "../components/Logo.jsx";
import CommitStrip from "../components/CommitStrip.jsx";

import { trackList } from "../data/tracks.js";


const faqs = [
  {
    q: "What happens if I miss a day?",
    a: "Your streak resets, but your work doesn't disappear. The missed day stays in your history and you can continue from the next challenge.",
  },
  {
    q: "Do I need to already know how to code?",
    a: "You should know basic programming and Git. Every challenge is scoped so you know exactly what to build, what to submit and what good completion looks like.",
  },
  {
    q: "Why GitHub and LinkedIn?",
    a: "GitHub proves that you built something. LinkedIn proves that you can communicate what you built. Together they create a public record of your progress.",
  },
  {
    q: "Is ABTalks free?",
    a: "Yes. The challenge is designed for college students and doesn't require a card or paid subscription.",
  },
];


function SectionEyebrow({ children }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-ember" />

      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ember">
        {children}
      </span>
    </div>
  );
}


function ArrowButton({
  children,
  onClick,
  secondary = false,
}) {
  return (
    <button
      onClick={onClick}
      className={
        secondary
          ? "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-surface-line bg-surface/50 px-5 text-sm font-semibold text-ink2 transition-all hover:border-signal/40 hover:bg-surface"
          : "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ember px-5 text-sm font-bold text-ink shadow-glow transition-all hover:-translate-y-0.5 hover:bg-ember-soft"
      }
    >
      {children}

      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}


function MiniProofCard({ day, title, children }) {
  return (
    <div className="rounded-xl border border-surface-line bg-ink/70 p-3.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
          Day {String(day).padStart(2, "0")}
        </span>

        <span className="inline-flex items-center gap-1 text-[9px] text-commit">
          <Check className="h-3 w-3" />
          shipped
        </span>
      </div>

      <p className="mt-2 text-xs font-semibold text-ink2">
        {title}
      </p>

      {children}
    </div>
  );
}


export default function Landing() {
  const navigate = useNavigate();

  const [openFaq, setOpenFaq] = useState(0);

  const heroRef = useRef(null);
  const previewRef = useRef(null);
  const statsRef = useRef(null);
  const sectionRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".landing-nav", {
        y: -20,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".hero-badge",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.35"
        )
        .from(
          ".hero-title",
          {
            y: 35,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.3"
        )
        .from(
          ".hero-description",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.55"
        )
        .from(
          ".hero-actions",
          {
            y: 20,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          ".hero-proof",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          previewRef.current,
          {
            x: 50,
            opacity: 0,
            rotateY: -8,
            duration: 1,
          },
          "-=0.8"
        );

      gsap.utils.toArray(".scroll-reveal").forEach((element) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            once: true,
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);


  const start = () => {
    navigate("/login");
  };


  const openTrack = (slug) => {
    navigate(`/tracks/${slug}`);
  };


  return (
    <div
      ref={heroRef}
      className="min-h-screen overflow-x-hidden bg-ink text-ink2 grain"
    >

      {/* NAVIGATION */}

      <header className="landing-nav sticky top-0 z-50 border-b border-surface-line/60 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Logo />

          <div className="flex items-center gap-2 sm:gap-3">

            <span className="hidden text-[10px] font-mono uppercase tracking-widest text-muted sm:block">
              60 days · public proof
            </span>

            <button
              onClick={() => navigate("/login")}
              className="rounded-lg border border-surface-line bg-surface/60 px-3.5 py-2 text-xs font-semibold text-ink2 transition-all hover:border-signal/40 hover:text-ink"
            >
              Sign in
            </button>

          </div>
        </div>
      </header>


      <main>

        {/* HERO */}

        <section className="relative isolate">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-ember/10 blur-[120px]"
          />

          <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-24">

            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

              {/* HERO COPY */}

              <div>

                <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-ember/20 bg-ember/5 px-3 py-1.5">

                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-commit" />

                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-ember">
                    60-day coding challenge
                  </span>

                </div>


                <h1 className="hero-title mt-6 max-w-3xl font-display text-[2.65rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink2 sm:text-5xl lg:text-[4.6rem]">

                  Stop saying
                  <br />

                  you're learning.
                  <br />

                  <span className="text-ember">
                    Show it.
                  </span>

                </h1>


                <p className="hero-description mt-6 max-w-xl text-[15px] leading-7 text-muted sm:text-base">
                  ABTalks turns 60 days of coding into a public record of
                  what you actually build. One focused task every day.
                  One GitHub commit. One LinkedIn post.
                </p>


                <div className="hero-actions mt-7 flex flex-col gap-3 sm:flex-row">

                  <ArrowButton onClick={start}>
                    Start Day 1
                  </ArrowButton>

                  <ArrowButton
                    onClick={() => navigate("/dashboard")}
                    secondary
                  >
                    Explore a dashboard
                  </ArrowButton>

                </div>


                <div className="hero-proof mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-muted">

                  <span className="inline-flex items-center gap-1.5">
                    <Github className="h-3.5 w-3.5" />
                    GitHub proof
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn proof
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Free for students
                  </span>

                </div>

              </div>


              {/* PRODUCT PREVIEW */}

              <div
                ref={previewRef}
                className="relative"
              >

                <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-ember/5 blur-2xl" />

                <div className="overflow-hidden rounded-[1.75rem] border border-surface-line bg-surface shadow-2xl">

                  <div className="flex items-center justify-between border-b border-surface-line px-4 py-3">

                    <div className="flex items-center gap-2">

                      <div className="h-2 w-2 rounded-full bg-commit" />

                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
                        Riya's challenge
                      </span>

                    </div>

                    <span className="font-mono text-[9px] text-muted">
                      12 / 60
                    </span>

                  </div>


                  <div className="p-4 sm:p-6">

                    <div className="flex items-end justify-between">

                      <div>

                        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                          Current streak
                        </p>

                        <div className="mt-1 flex items-center gap-2">

                          <span className="font-display text-4xl font-extrabold tracking-tight text-ink2">
                            7
                          </span>

                          <Flame
                            className="h-5 w-5 text-ember"
                            fill="currentColor"
                            strokeWidth={0}
                          />

                        </div>

                      </div>


                      <div className="text-right">

                        <p className="font-mono text-[9px] text-muted">
                          COMPLETION
                        </p>

                        <p className="mt-1 text-sm font-bold text-ink2">
                          17%
                        </p>

                      </div>

                    </div>


                    <div className="mt-5 rounded-xl border border-surface-line bg-ink p-3.5">

                      <div className="mb-3 flex items-center justify-between">

                        <span className="text-[9px] text-muted">
                          Your 60-day journey
                        </span>

                        <span className="font-mono text-[9px] text-ember">
                          DAY 12
                        </span>

                      </div>


                      <CommitStrip
                        submissions={Array.from(
                          { length: 11 },
                          (_, i) => ({
                            day: i + 1,
                            status:
                              i === 3
                                ? "missed"
                                : "submitted",
                          })
                        )}
                        currentDay={12}
                        totalDays={60}
                        size="sm"
                      />

                    </div>


                    <div className="mt-4 rounded-xl border border-ember/20 bg-ember/5 p-4">

                      <div className="flex items-center justify-between">

                        <span className="font-mono text-[9px] font-semibold uppercase tracking-widest text-ember">
                          Today's build
                        </span>

                        <span className="text-[9px] text-muted">
                          ~60 min
                        </span>

                      </div>


                      <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-ink2">
                        Build something worth shipping.
                      </h3>


                      <p className="mt-1.5 text-[11px] leading-5 text-muted">
                        Complete the task, push your work and share what you learned.
                      </p>


                      <div className="mt-3 flex items-center gap-2">

                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink">
                          <Github className="h-3.5 w-3.5 text-muted" />
                        </div>

                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink">
                          <Linkedin className="h-3.5 w-3.5 text-muted" />
                        </div>

                        <span className="ml-auto rounded-lg bg-ember px-3 py-1.5 text-[9px] font-bold text-ink">
                          Ship day 12
                        </span>

                      </div>

                    </div>


                    <div className="mt-4 grid grid-cols-2 gap-2">

                      <MiniProofCard
                        day={10}
                        title="API pagination"
                      >
                        <div className="mt-2 flex items-center gap-1.5 text-[9px] text-muted">
                          <Github className="h-3 w-3" />
                          commit verified
                        </div>
                      </MiniProofCard>


                      <MiniProofCard
                        day={11}
                        title="Auth middleware"
                      >
                        <div className="mt-2 flex items-center gap-1.5 text-[9px] text-muted">
                          <Linkedin className="h-3 w-3" />
                          post published
                        </div>
                      </MiniProofCard>

                    </div>

                  </div>
                </div>


                <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-surface-line bg-surface px-4 py-3 shadow-xl sm:block">

                  <div className="flex items-center gap-2.5">

                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ember/10">
                      <Trophy className="h-4 w-4 text-ember" />
                    </div>

                    <div>

                      <p className="text-[9px] uppercase tracking-wider text-muted">
                        Standing
                      </p>

                      <p className="font-mono text-xs font-bold text-ink2">
                        #24 · top builders
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>


        {/* STATS */}

        <section className="scroll-reveal border-y border-surface-line bg-surface/30">

          <div className="mx-auto grid max-w-7xl grid-cols-3 px-4 sm:px-6 lg:px-8">

            {[
              ["3,412", "students"],
              ["61,800+", "commits shipped"],
              ["180+", "colleges"],
            ].map(([value, label]) => (

              <div
                key={label}
                className="border-r border-surface-line px-2 py-6 text-center last:border-r-0 sm:py-8"
              >

                <p className="font-display text-xl font-extrabold tracking-tight text-ink2 sm:text-3xl">
                  {value}
                </p>

                <p className="mt-1 text-[9px] uppercase tracking-widest text-muted sm:text-[10px]">
                  {label}
                </p>

              </div>

            ))}

          </div>
        </section>


        {/* HOW IT WORKS */}

        <section className="scroll-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

          <SectionEyebrow>
            The loop
          </SectionEyebrow>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
              The simplest way to build consistency.
            </h2>

            <p className="max-w-sm text-sm leading-6 text-muted">
              Don't plan a giant project. Just show up, build one useful thing,
              and leave proof behind.
            </p>

          </div>


          <div className="mt-10 grid gap-3 md:grid-cols-3">

            {[
              {
                number: "01",
                icon: Users,
                title: "Choose your track",
                description:
                  "Pick the direction you want to grow in: Full Stack, Frontend, or Backend / DSA.",
              },
              {
                number: "02",
                icon: Check,
                title: "Build today's task",
                description:
                  "Get one clearly scoped challenge. Know what to build before you open your editor.",
              },
              {
                number: "03",
                icon: Flame,
                title: "Leave public proof",
                description:
                  "Submit your GitHub work and LinkedIn post. Your progress becomes visible.",
              },
            ].map((item) => {

              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group relative overflow-hidden rounded-2xl border border-surface-line bg-surface p-5 transition-all hover:-translate-y-1 hover:border-signal/30"
                >

                  <div className="flex items-center justify-between">

                    <span className="font-mono text-[10px] text-muted">
                      {item.number}
                    </span>

                    <Icon className="h-4 w-4 text-ember" />

                  </div>

                  <h3 className="mt-8 font-display text-lg font-bold text-ink2">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.description}
                  </p>

                </article>
              );

            })}

          </div>
        </section>


        {/* TRACKS */}

        <section className="scroll-reveal border-y border-surface-line bg-surface/20">

          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

            <SectionEyebrow>
              Pick your direction
            </SectionEyebrow>


            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

              <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
                Same discipline.
                <br />
                Different path.
              </h2>

              <p className="max-w-sm text-sm leading-6 text-muted">
                Explore the path before you commit.
              </p>

            </div>


            <div className="mt-9 grid gap-3 md:grid-cols-3">

              {trackList.map((track, index) => {

                const Icon = track.icon;

                return (
                  <button
                    key={track.id}
                    onClick={() => openTrack(track.slug)}
                    className="group relative overflow-hidden rounded-2xl border border-surface-line bg-surface p-5 text-left transition-all duration-500 hover:-translate-y-2 hover:border-ember/40 hover:shadow-2xl"
                  >

                    {/* hover glow */}

                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ember/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />


                    <div className="relative">

                      <div className="flex items-center justify-between">

                        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
                          0{index + 1}
                        </span>

                        <span className="rounded-full border border-surface-line px-2 py-1 text-[8px] font-semibold uppercase tracking-wider text-muted">
                          {track.tag}
                        </span>

                      </div>


                      <div className="mt-8 flex h-11 w-11 items-center justify-center rounded-xl border border-surface-line bg-ink transition-all duration-500 group-hover:border-ember/30 group-hover:bg-ember/10">

                        <Icon className="h-5 w-5 text-muted transition-colors group-hover:text-ember" />

                      </div>


                      <h3 className="mt-5 font-display text-xl font-bold text-ink2">
                        {track.name}
                      </h3>


                      <p className="mt-2 min-h-[72px] text-sm leading-6 text-muted">
                        {track.description}
                      </p>


                      <div className="mt-6 flex items-center justify-between">

                        <span className="text-[10px] font-semibold text-ember">
                          Explore track
                        </span>

                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-line transition-all group-hover:border-ember/30 group-hover:bg-ember/10">

                          <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ember" />

                        </span>

                      </div>

                    </div>

                  </button>
                );

              })}

            </div>

          </div>

        </section>


        {/* FAQ */}

        <section className="scroll-reveal mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20">

          <div className="text-center">

            <SectionEyebrow>
              Before you start
            </SectionEyebrow>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
              Questions worth answering.
            </h2>

          </div>


          <div className="mt-10 divide-y divide-surface-line border-y border-surface-line">

            {faqs.map((faq, index) => {

              const isOpen = openFaq === index;

              return (
                <div key={faq.q}>

                  <button
                    onClick={() =>
                      setOpenFaq(isOpen ? -1 : index)
                    }
                    className="flex min-h-16 w-full items-center justify-between gap-5 text-left"
                  >

                    <span className="text-sm font-semibold text-ink2 sm:text-[15px]">
                      {faq.q}
                    </span>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${
                        isOpen
                          ? "rotate-180 text-ember"
                          : ""
                      }`}
                    />

                  </button>


                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >

                    <div className="overflow-hidden">

                      <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-muted">
                        {faq.a}
                      </p>

                    </div>

                  </div>

                </div>
              );

            })}

          </div>

        </section>


        {/* CTA */}

        <section className="scroll-reveal mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">

          <div className="relative overflow-hidden rounded-[1.75rem] border border-ember/20 bg-surface px-5 py-12 text-center sm:px-10 sm:py-16">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-3xl"
            />

            <div className="relative">

              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-ember/10">
                <Sparkles className="h-5 w-5 text-ember" />
              </div>

              <h2 className="mx-auto mt-5 max-w-xl font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
                Your Day 1 is waiting.
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                Start small. Ship something today.
                In 60 days, you'll have proof that you didn't just learn —
                you built.
              </p>

              <div className="mt-7">
                <ArrowButton onClick={start}>
                  Start the 60-day challenge
                </ArrowButton>
              </div>

            </div>

          </div>

        </section>

      </main>


      {/* FOOTER */}

      <footer className="border-t border-surface-line">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">

          <Logo className="mx-auto opacity-80 md:mx-0" />

          <div className="flex flex-col items-center gap-1 text-[10px] text-muted md:items-end">

            <p>
              Built for students, by students.
            </p>

            <p className="font-mono">
              Not affiliated with GitHub or LinkedIn.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}