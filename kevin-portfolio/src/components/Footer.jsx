import { useEffect, useState } from "react";
import profileData from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";
import SocialIcon from "./SocialIcon.jsx";
import ContactForm from "./ContactForm.jsx";
import { api } from "../lib/api.js";

export default function Footer() {
  const [views, setViews] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api
      .trackView()
      .then((d) => !cancelled && setViews(d.views))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-slate-200 bg-white px-6 py-20 dark:border-slate-900 dark:bg-slate-950"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeading
          index="06"
          label="Get In Touch"
          eyebrow="Open to collaboration"
        />

        <div className="mb-14 grid grid-cols-1 items-start gap-10 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h3 className="mb-4 text-2xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
              Let&apos;s build{" "}
              <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent dark:from-emerald-300 dark:to-teal-300">
                meaningful solutions
              </span>{" "}
              together.
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Reach out for collaborations, project opportunities, or
              development queries. I&apos;m especially keen on humanitarian
              tech, community platforms, and frontend engineering work.
            </p>

            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800/80 dark:bg-slate-900/40">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Direct Channels
            </p>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="break-all font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    {profileData.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Phone
                </dt>
                <dd className="font-mono text-slate-700 dark:text-slate-300">
                  {profileData.phone1}
                  <br />
                  {profileData.phone2}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Location
                </dt>
                <dd className="text-slate-700 dark:text-slate-300">
                  {profileData.location}
                </dd>
              </div>
              <div className="border-t border-slate-200 pt-3 dark:border-slate-800/80">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Document
                </dt>
                <dd>
                  <a
                    href={profileData.cv}
                    download
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    <span aria-hidden="true">↓</span>
                    Download Full CV (PDF)
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-10 dark:border-slate-900">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            ▌ Connect With Me
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {profileData.socials.map((s) => {
              const isExternal = s.href.startsWith("http");
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(isExternal
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex h-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-emerald-500/40 hover:bg-emerald-50 dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:bg-slate-900/70"
                    aria-label={`${s.label} — ${s.handle}`}
                  >
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors group-hover:bg-emerald-500/10 group-hover:text-emerald-600 dark:bg-slate-950 dark:text-slate-400 dark:group-hover:text-emerald-400">
                      <SocialIcon name={s.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-widest text-slate-500">
                        {s.label}
                      </span>
                      <span className="block truncate text-xs font-medium text-slate-800 dark:text-slate-200 sm:text-[13px]">
                        {s.handle}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-10 dark:border-slate-900">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
            ▌ Professional References
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {profileData.referees.map((ref) => (
              <div
                key={ref.name}
                className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800/80 dark:bg-slate-900/30 sm:text-[13px]"
              >
                <p className="mb-0.5 text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  {ref.name}
                </p>
                <p className="mb-3 text-emerald-600 dark:text-emerald-400">
                  {ref.role}
                </p>
                <div className="space-y-1 font-mono text-[11px] text-slate-600 dark:text-slate-400 sm:text-xs">
                  <p>
                    <span className="text-slate-400 dark:text-slate-600">
                      tel{" "}
                    </span>
                    {ref.phone}
                  </p>
                  <p>
                    <span className="text-slate-400 dark:text-slate-600">
                      mail{" "}
                    </span>
                    <a
                      href={`mailto:${ref.email}`}
                      className="break-all hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      {ref.email}
                    </a>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 p-8 text-center sm:p-10 dark:border-emerald-500/20 dark:from-emerald-500/15 dark:via-teal-500/10 dark:to-cyan-500/10">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-400">
            ◉ Final word
          </p>
          <p className="mx-auto max-w-2xl text-lg font-semibold leading-snug text-slate-800 dark:text-slate-100 sm:text-xl md:text-2xl">
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent dark:from-emerald-300 dark:to-teal-300">
              Code, community, and conviction
            </span>{" "}
            — that&apos;s how I build. If any of it resonates,{" "}
            <a
              href={`mailto:${profileData.email}`}
              className="underline decoration-emerald-500/60 decoration-2 underline-offset-4 hover:text-emerald-600 hover:decoration-emerald-500 dark:hover:text-emerald-300"
            >
              let&apos;s talk
            </a>
            .
          </p>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 font-mono text-[11px] text-slate-500 dark:border-slate-900 dark:text-slate-600 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profileData.name}
            {views !== null && (
              <span className="ml-3 text-slate-400 dark:text-slate-600">
                · {views.toLocaleString()} views
              </span>
            )}
          </p>
          <p>
            Crafted with{" "}
            <span className="text-emerald-600 dark:text-emerald-500">
              React
            </span>{" "}
            &{" "}
            <span className="text-teal-600 dark:text-teal-500">
              Tailwind CSS
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
