import profileData from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";
import { api } from "../lib/api.js";

export default function Resume() {
  const trackDownload = () => {
    api.trackResume().catch(() => {});
  };

  return (
    <section
      id="resume"
      className="border-t border-slate-200 bg-slate-100/40 px-6 py-20 dark:border-slate-900 dark:bg-slate-900/20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="05"
          label="Full Résumé"
          eyebrow="The complete story"
        />

        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Browse the full CV inline or download a copy for offline review.
            Includes detailed experience, education, certifications, and
            references.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={profileData.cv}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:border-slate-400 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
            >
              Open in New Tab
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profileData.cv}
              download
              onClick={trackDownload}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 text-sm font-bold tracking-wide text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5"
            >
              <span aria-hidden="true">↓</span>
              Download PDF
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-emerald-500/[0.03] dark:border-slate-800/80 dark:bg-slate-950">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-[11px] uppercase tracking-widest text-slate-600 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              kevin-key-gahungu-cv.pdf
            </span>
            <span className="hidden sm:inline">PDF · Preview</span>
          </div>

          <object
            data={`${profileData.cv}#view=FitH`}
            type="application/pdf"
            className="block h-[70vh] min-h-[500px] w-full bg-slate-100 dark:bg-slate-900"
            aria-label="Kevin Key Gahungu — CV preview"
          >
            <div className="flex h-full flex-col items-center justify-center gap-3 p-10 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Your browser cannot display the embedded PDF preview.
              </p>
              <a
                href={profileData.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-400"
              >
                Open the CV
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </object>
        </div>
      </div>
    </section>
  );
}
