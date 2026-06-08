import { useState } from "react";
import { api } from "../lib/api.js";

const initial = { name: "", email: "", subject: "", message: "", website: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", msg: "" });
    try {
      await api.sendContact(form);
      setStatus({
        state: "success",
        msg: "Thanks — your message is on its way.",
      });
      setForm(initial);
    } catch (err) {
      setStatus({
        state: "error",
        msg: err.message || "Something went wrong. Try again.",
      });
    }
  };

  const disabled = status.state === "loading";

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/40"
      noValidate
    >
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
        ▌ Send a Message
      </p>

      {/* honeypot */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field
          label="Name"
          name="name"
          value={form.name}
          onChange={onChange}
          disabled={disabled}
          required
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          disabled={disabled}
          required
        />
      </div>

      <Field
        label="Subject"
        name="subject"
        value={form.subject}
        onChange={onChange}
        disabled={disabled}
        className="mt-3"
      />

      <label className="mt-3 block">
        <span className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-slate-500">
          Message
        </span>
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          disabled={disabled}
          required
          minLength={10}
          rows={5}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-100"
        />
      </label>

      <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={disabled}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-bold tracking-wide text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status.state === "loading" ? "Sending…" : "Send Message"}
          <span aria-hidden="true">→</span>
        </button>
        {status.msg && (
          <p
            role="status"
            className={`text-xs ${
              status.state === "error"
                ? "text-red-600 dark:text-red-400"
                : "text-emerald-600 dark:text-emerald-400"
            }`}
          >
            {status.msg}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({ label, className = "", ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block font-mono text-[11px] uppercase tracking-wider text-slate-500">
        {label}
        {props.required && <span className="ml-0.5 text-emerald-500">*</span>}
      </span>
      <input
        {...props}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-100"
      />
    </label>
  );
}
