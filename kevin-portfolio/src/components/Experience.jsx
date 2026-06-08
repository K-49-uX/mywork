import profileData from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200 bg-slate-100/40 px-6 py-20 dark:border-slate-900 dark:bg-slate-900/20 md:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          index="03"
          label="Leadership History"
          eyebrow="Roles & impact"
        />

        <ol className="relative space-y-10 border-l border-slate-300 pl-6 dark:border-slate-800/80 sm:space-y-12 sm:pl-8">
          {profileData.experience.map((exp) => (
            <li key={exp.role} className="group relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-500 bg-white transition-all duration-300 group-hover:scale-110 dark:bg-slate-950 dark:group-hover:border-emerald-300 sm:-left-[41px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-emerald-400" />
              </span>

              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div>
                  <h4 className="text-lg font-bold leading-tight text-slate-900 dark:text-white sm:text-xl">
                    {exp.role}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {exp.company}
                  </p>
                </div>
                <span className="inline-flex w-fit rounded-full bg-slate-200 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-2 text-[14px] leading-relaxed text-slate-700 dark:text-slate-400">
                {exp.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-emerald-500"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
