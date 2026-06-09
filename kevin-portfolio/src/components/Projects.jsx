import profileData from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

function statusClasses(status) {
  if (status === "Ongoing") {
    return "bg-amber-400/10 text-amber-700 border-amber-500/30 dark:text-amber-400 dark:border-amber-400/20";
  }
  if (status === "Completed") {
    return "bg-emerald-400/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-400 dark:border-emerald-400/20";
  }
  return "bg-cyan-400/10 text-cyan-700 border-cyan-500/30 dark:text-cyan-400 dark:border-cyan-400/20";
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <SectionHeading
        index="02"
        label="Featured Work"
        eyebrow="Selected case studies"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profileData.projects.map((project, idx) => (
          <article
            key={project.title}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-md dark:border-slate-800/80 dark:bg-slate-900/40 dark:shadow-none dark:hover:bg-slate-900/70"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <div>
              <div className="mb-5 flex items-start justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">
                  Project · 0{idx + 1}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${statusClasses(
                    project.status
                  )}`}
                >
                  {project.status}
                </span>
              </div>

              <h4 className="mb-2 text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300 sm:text-[22px]">
                {project.title}
              </h4>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400/90">
                {project.tagline}
              </p>

              <p className="mb-6 text-[14px] leading-relaxed text-slate-600 dark:text-slate-400">
                {project.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800/80">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-950/80 dark:text-slate-400"
                >
                  {t}
                </span>
              ))}
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                View Live
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
