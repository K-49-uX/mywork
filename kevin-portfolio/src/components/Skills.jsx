import profileData from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

const groups = [
  {
    label: "Technical Stack",
    key: "technical",
    accent: "text-emerald-600 dark:text-emerald-400",
    pillHover:
      "hover:border-emerald-500/40 hover:text-emerald-700 dark:hover:text-emerald-300",
  },
  {
    label: "Management",
    key: "management",
    accent: "text-teal-600 dark:text-teal-400",
    pillHover:
      "hover:border-teal-500/40 hover:text-teal-700 dark:hover:text-teal-300",
  },
  {
    label: "Core Dynamics",
    key: "soft",
    accent: "text-cyan-600 dark:text-cyan-400",
    pillHover:
      "hover:border-cyan-500/40 hover:text-cyan-700 dark:hover:text-cyan-300",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-slate-200 bg-slate-100/50 px-6 py-20 dark:border-slate-900 dark:bg-slate-900/30 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          label="Capabilities Matrix"
          eyebrow="What I bring"
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {groups.map(({ label, key, accent, pillHover }) => (
            <div key={key}>
              <h4
                className={`mb-4 font-mono text-[11px] uppercase tracking-[0.2em] ${accent}`}
              >
                ▌ {label}
              </h4>
              <div className="flex flex-wrap gap-2">
                {profileData.skills[key].map((s) => (
                  <span
                    key={s}
                    className={`rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-slate-300 sm:text-[13px] ${pillHover}`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div>
            <h4 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              ▌ Languages
            </h4>
            <ul className="space-y-2 text-sm">
              {profileData.skills.languages.map((s) => {
                const [lang, level] = s.split(" (");
                return (
                  <li
                    key={s}
                    className="flex items-baseline justify-between gap-3 border-b border-slate-200 pb-1.5 text-slate-800 dark:border-slate-900/80 dark:text-slate-200"
                  >
                    <span className="font-medium">{lang}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {level?.replace(")", "")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
