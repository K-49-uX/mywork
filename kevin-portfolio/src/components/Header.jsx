import profileData from "../data/profile.js";
import ThemeToggle from "./ThemeToggle.jsx";

const navLinks = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#resume", label: "Résumé" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-900/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href="#top"
          className="group flex items-center gap-2 font-mono text-base font-extrabold tracking-[0.2em] sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-sm font-black text-slate-950 shadow-md shadow-emerald-500/30 transition-transform group-hover:scale-105">
            G
          </span>
          <span>
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent dark:from-emerald-300 dark:via-teal-300 dark:to-cyan-300">
              G
            </span>
            <span className="text-emerald-500 dark:text-emerald-400">.</span>
            <span className="text-slate-900 dark:text-white">KEVIN</span>
          </span>
        </a>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-1 font-mono text-[13px]">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="rounded-full px-3.5 py-2 font-semibold uppercase tracking-[0.18em] text-slate-600 transition-all duration-300 hover:bg-emerald-500/10 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href={`mailto:${profileData.email}`}
            className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 font-mono text-[12px] font-bold tracking-wider text-emerald-700 shadow-sm shadow-emerald-500/10 transition-all duration-300 hover:border-emerald-500/70 hover:bg-emerald-500/20 dark:text-emerald-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-200 sm:text-[13px]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="hidden sm:inline">AVAILABLE NOW</span>
            <span className="sm:hidden">HIRE</span>
          </a>
        </div>
      </div>
    </header>
  );
}
