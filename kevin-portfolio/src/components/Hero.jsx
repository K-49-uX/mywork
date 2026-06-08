import profileData from "../data/profile.js";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-6 pt-12 pb-20 sm:pt-16 md:pt-24 md:pb-28"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div className="order-2 lg:order-1">
          <div className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/60">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              Based in {profileData.location}
            </span>
          </div>

          <p className="mb-3 font-mono text-sm text-slate-500 sm:text-base">
            Hi, I&apos;m
          </p>

          <h1 className="mb-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-900 dark:text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            <span className="block bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-300 dark:via-teal-300 dark:to-cyan-300">
              Gahungu Kevin
            </span>
            <span className="block">
              Key<span className="text-emerald-500 dark:text-emerald-400">.</span>
            </span>
          </h1>

          <h2 className="mb-8 max-w-2xl text-lg font-medium leading-snug text-slate-700 dark:text-slate-200 sm:text-xl md:text-2xl">
            Software Engineering Student &amp; Full-Stack Developer bridging the gap
            between{" "}
            <span className="text-emerald-600 dark:text-emerald-400">clean code</span>{" "}
            and{" "}
            <span className="text-teal-600 dark:text-teal-400">
              humanitarian solutions
            </span>
            .
          </h2>

          <p className="mb-10 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base md:text-[17px]">
            {profileData.summary}
          </p>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-3.5 text-sm font-bold tracking-wide text-slate-950 shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-emerald-400 hover:to-teal-400 sm:text-base"
            >
              View My Work
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-slate-400 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800 sm:text-base"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-8 font-mono text-xs text-slate-600 dark:border-slate-900 dark:text-slate-500 sm:text-sm">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-600">
              Find me
            </span>
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              href={`mailto:${profileData.email}`}
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Email <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#resume"
              className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              Résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-emerald-400/40 via-teal-400/30 to-cyan-400/30 opacity-70 blur-2xl dark:from-emerald-500/30 dark:via-teal-500/20 dark:to-cyan-500/20"
            />
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-20 w-20 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 sm:h-24 sm:w-24 dark:bg-emerald-500/5"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-20 w-20 rounded-2xl border border-teal-500/40 bg-teal-500/10 sm:h-24 sm:w-24 dark:bg-teal-500/5"
            />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-2xl shadow-emerald-500/10 dark:border-slate-800 dark:bg-slate-900">
              <img
                src="/kevin.jpg"
                alt="Portrait of Gahungu Kevin Key"
                loading="eager"
                width="600"
                height="700"
                className="block h-auto w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-300">
                    ◉ ON THE GROUND
                  </p>
                  <p className="mt-1 text-sm font-bold text-white sm:text-base">
                    Turkana, Kenya
                  </p>
                </div>
                <span className="rounded-full border border-emerald-400/40 bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-300 backdrop-blur">
                  2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
