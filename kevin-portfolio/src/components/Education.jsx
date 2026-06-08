import profileData from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <SectionHeading
        index="04"
        label="Learning & Education"
        eyebrow="Foundations"
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <h4 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
            ▌ Certifications
          </h4>
          <ul className="space-y-2.5">
            {profileData.certifications.map((cert) => (
              <li
                key={cert}
                className="group flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-emerald-500/40 hover:bg-emerald-50 dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:border-emerald-500/30 dark:hover:bg-slate-900/70"
              >
                <span
                  aria-hidden="true"
                  className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-[10px] font-bold text-emerald-600 dark:text-emerald-400"
                >
                  ✓
                </span>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {cert}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-teal-600 dark:text-teal-400">
            ▌ Academic Background
          </h4>
          <ul className="space-y-3">
            {profileData.education.map((edu) => (
              <li
                key={edu.school}
                className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-teal-500/40 hover:bg-teal-50 dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:border-teal-500/30 dark:hover:bg-slate-900/70"
              >
                <div className="mb-1 flex items-start justify-between gap-3">
                  <h5 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    {edu.school}
                  </h5>
                  <span className="flex-shrink-0 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    {edu.period}
                  </span>
                </div>
                <p className="font-mono text-xs text-teal-700 dark:text-teal-400/90">
                  {edu.certificate}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
