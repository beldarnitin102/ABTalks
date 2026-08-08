import { useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Code2,
  Layers3,
  Play,
  Server,
  Sparkles,
  Terminal,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Logo from "../components/Logo.jsx";
import { getTrackBySlug } from "../data/tracks.js";

gsap.registerPlugin(ScrollTrigger);


export default function TrackDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const pageRef = useRef(null);

  const track = getTrackBySlug(slug);


  useEffect(() => {
    if (!track) return;

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".track-nav", {
        y: -20,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          ".track-back",
          {
            x: -20,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.25"
        )
        .from(
          ".track-hero-content > *",
          {
            y: 30,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
          },
          "-=0.25"
        )
        .from(
          ".track-hero-card",
          {
            x: 40,
            opacity: 0,
            rotateY: -8,
            duration: 0.9,
          },
          "-=0.7"
        );


      gsap.utils.toArray(".track-reveal").forEach((element) => {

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

    }, pageRef);

    return () => ctx.revert();
  }, [track]);


  if (!track) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink text-ink2">
        <div className="text-center">
          <p className="font-mono text-xs text-muted">
            404 · TRACK NOT FOUND
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-4 rounded-xl bg-ember px-5 py-3 text-sm font-bold text-ink"
          >
            Back home
          </button>
        </div>
      </div>
    );
  }


  const Icon = track.icon;


  return (
    <div
      ref={pageRef}
      className="min-h-screen overflow-x-hidden bg-ink text-ink2 grain"
    >

      {/* NAV */}

      <header className="track-nav sticky top-0 z-50 border-b border-surface-line/60 bg-ink/80 backdrop-blur-xl">

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          <Logo />

          <button
            onClick={() => navigate("/login")}
            className="rounded-lg border border-surface-line bg-surface/60 px-3.5 py-2 text-xs font-semibold text-ink2 transition-all hover:border-signal/40"
          >
            Start challenge
          </button>

        </div>

      </header>


      <main>

        {/* HERO */}

        <section className="relative isolate overflow-hidden">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-ember/10 blur-[130px]"
          />

          <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 sm:pb-24 sm:pt-12 lg:px-8 lg:pb-32">

            <button
              onClick={() => navigate("/")}
              className="track-back group inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-ink2"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              Back to all tracks
            </button>


            <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">

              {/* COPY */}

              <div className="track-hero-content">

                <div className="inline-flex items-center gap-2 rounded-full border border-ember/20 bg-ember/5 px-3 py-1.5">

                  <Icon className="h-3.5 w-3.5 text-ember" />

                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-ember">
                    {track.shortName}
                  </span>

                </div>


                <h1 className="mt-6 max-w-3xl font-display text-[2.9rem] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-[5.2rem]">

                  Become a
                  <br />

                  <span className="text-ember">
                    {track.name}
                  </span>

                  <br />

                  by shipping.
                </h1>


                <p className="mt-7 max-w-xl text-[15px] leading-7 text-muted sm:text-base">
                  {track.heroDescription}
                </p>


                <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                  <button
                    onClick={() => navigate("/login")}
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ember px-5 text-sm font-bold text-ink shadow-glow transition-all hover:-translate-y-0.5 hover:bg-ember-soft"
                  >
                    Start this track

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>


                  <button
                    onClick={() =>
                      document
                        .getElementById("curriculum")
                        ?.scrollIntoView({
                          behavior: "smooth",
                        })
                    }
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-surface-line bg-surface/50 px-5 text-sm font-semibold text-ink2 transition-all hover:border-signal/40"
                  >
                    See the path

                    <ArrowRight className="h-4 w-4" />
                  </button>

                </div>


                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] text-muted">

                  <span className="inline-flex items-center gap-2">
                    <Clock3 className="h-3.5 w-3.5" />
                    {track.dailyTime} / day
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5" />
                    {track.duration}
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    {track.level}
                  </span>

                </div>

              </div>


              {/* PREVIEW CARD */}

              <div className="track-hero-card relative">

                <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-ember/10 blur-3xl" />


                <div className="overflow-hidden rounded-[1.75rem] border border-surface-line bg-surface shadow-2xl">

                  <div className="flex items-center justify-between border-b border-surface-line px-5 py-4">

                    <div className="flex items-center gap-2">

                      <div className="h-2 w-2 rounded-full bg-commit" />

                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
                        {track.shortName} · 60 DAY PATH
                      </span>

                    </div>

                    <span className="font-mono text-[9px] text-ember">
                      01 → 60
                    </span>

                  </div>


                  <div className="p-5 sm:p-7">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-ember/20 bg-ember/10">

                      <Icon className="h-7 w-7 text-ember" />

                    </div>


                    <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      What you'll build
                    </p>


                    <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink2">
                      Real work.
                      <br />
                      Every single day.
                    </h2>


                    <div className="mt-6 space-y-3">

                      {track.sampleTasks.slice(0, 4).map((task) => (

                        <div
                          key={task}
                          className="flex items-center gap-3 rounded-xl border border-surface-line bg-ink/70 p-3"
                        >

                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ember/10">
                            <Check className="h-3.5 w-3.5 text-ember" />
                          </div>

                          <span className="text-xs text-muted">
                            {task}
                          </span>

                        </div>

                      ))}

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* QUICK STATS */}

        <section className="border-y border-surface-line bg-surface/30">

          <div className="mx-auto grid max-w-7xl grid-cols-3">

            {[
              [track.duration, "challenge"],
              [track.dailyTime, "per day"],
              [track.technologies.length, "core tools"],
            ].map(([value, label]) => (

              <div
                key={label}
                className="border-r border-surface-line px-3 py-7 text-center last:border-r-0 sm:py-9"
              >

                <p className="font-display text-xl font-extrabold text-ink2 sm:text-3xl">
                  {value}
                </p>

                <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-muted">
                  {label}
                </p>

              </div>

            ))}

          </div>

        </section>


        {/* TECHNOLOGIES */}

        <section className="track-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

            <div>

              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
                Stack
              </p>

              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
                Tools you'll
                <br />
                actually use.
              </h2>

            </div>


            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">

              {track.technologies.map((technology) => (

                <div
                  key={technology}
                  className="group rounded-xl border border-surface-line bg-surface p-4 transition-all hover:-translate-y-1 hover:border-ember/30"
                >

                  <Code2 className="h-4 w-4 text-muted transition-colors group-hover:text-ember" />

                  <p className="mt-4 text-xs font-semibold text-ink2">
                    {technology}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>


        {/* OUTCOMES */}

        <section className="track-reveal border-y border-surface-line bg-surface/20">

          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">

              <div>

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
                  After 60 days
                </p>

                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
                  You won't just
                  <br />
                  know more.
                  <br />
                  You'll have proof.
                </h2>

              </div>


              <div className="grid gap-3 sm:grid-cols-2">

                {track.outcomes.map((outcome, index) => (

                  <div
                    key={outcome}
                    className="rounded-2xl border border-surface-line bg-surface p-5"
                  >

                    <span className="font-mono text-[9px] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="mt-5 flex items-start gap-3">

                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ember/10">

                        <Check className="h-3.5 w-3.5 text-ember" />

                      </div>

                      <p className="text-sm leading-6 text-muted">
                        {outcome}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>


        {/* CURRICULUM */}

        <section
          id="curriculum"
          className="track-reveal mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >

          <div className="max-w-2xl">

            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
              The 60-day path
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
              Four phases.
              <br />
              One direction.
            </h2>

          </div>


          <div className="mt-10 grid gap-3 md:grid-cols-2">

            {track.phases.map((phase) => (

              <article
                key={phase.number}
                className="group relative overflow-hidden rounded-2xl border border-surface-line bg-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ember/30"
              >

                <div className="flex items-center justify-between">

                  <span className="font-mono text-[10px] text-ember">
                    PHASE {phase.number}
                  </span>

                  <span className="font-mono text-[9px] text-muted">
                    {phase.days}
                  </span>

                </div>


                <h3 className="mt-10 font-display text-xl font-bold text-ink2">
                  {phase.title}
                </h3>


                <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                  {phase.description}
                </p>


                <div className="mt-6 h-px bg-surface-line" />


                <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-muted">

                  <Play className="h-3 w-3 text-ember" />

                  Daily builds inside this phase

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* SAMPLE TASKS */}

        <section className="track-reveal border-y border-surface-line bg-surface/20">

          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">

              <div>

                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
                  Daily proof
                </p>

                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
                  Small tasks.
                  <br />
                  Real output.
                </h2>

              </div>


              <div className="space-y-2">

                {track.sampleTasks.map((task, index) => (

                  <div
                    key={task}
                    className="group flex items-center gap-4 rounded-xl border border-surface-line bg-surface p-4 transition-all hover:border-ember/30"
                  >

                    <span className="font-mono text-[9px] text-muted">
                      DAY {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 text-sm font-medium text-ink2">
                      {task}
                    </span>

                    <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ember" />

                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>


        {/* FINAL CTA */}

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">

          <div className="relative overflow-hidden rounded-[1.75rem] border border-ember/20 bg-surface px-5 py-12 text-center sm:px-10 sm:py-16">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/10 blur-3xl"
            />

            <div className="relative">

              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-ember/10">
                <Sparkles className="h-5 w-5 text-ember" />
              </div>


              <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-ink2 sm:text-4xl">
                Ready to start {track.name}?
              </h2>


              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-muted">
                Pick your track, complete one task every day and leave
                public proof behind.
              </p>


              <button
                onClick={() => navigate("/login")}
                className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ember px-6 text-sm font-bold text-ink shadow-glow transition-all hover:-translate-y-0.5 hover:bg-ember-soft"
              >

                Start the 60-day challenge

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />

              </button>

            </div>

          </div>

        </section>

      </main>


      <footer className="border-t border-surface-line">

        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:items-center md:justify-between md:text-left lg:px-8">

          <Logo className="mx-auto opacity-80 md:mx-0" />

          <p className="text-[10px] text-muted">
            Built for students, by students.
          </p>

        </div>

      </footer>

    </div>
  );
}