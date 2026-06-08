export default function SectionHeading({ index, label, eyebrow }) {
  return (
    <div className="mb-10 flex items-baseline gap-3 md:mb-12">
      <span className="font-mono text-xs font-bold tracking-widest text-emerald-600 dark:text-emerald-400">
        {index}
      </span>
      <span
        aria-hidden="true"
        className="h-px w-8 flex-shrink-0 bg-slate-300 dark:bg-slate-800"
      />
      <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-slate-700 dark:text-slate-300 sm:text-sm">
        {label}
      </h3>
      {eyebrow ? (
        <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-600 sm:inline">
          {eyebrow}
        </span>
      ) : null}
    </div>
  );
}
