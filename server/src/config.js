import "dotenv/config";

const required = (key, fallback) => {
  const v = process.env[key] ?? fallback;
  if (v === undefined) throw new Error(`Missing env var: ${key}`);
  return v;
};

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  corsOrigins: (process.env.CORS_ORIGIN ?? "http://localhost:5173")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  contact: {
    to: process.env.CONTACT_TO,
    from: process.env.CONTACT_FROM,
  },
  resumeUrl: process.env.RESUME_URL ?? "/kevin-key-gahungu-cv.pdf",
};

export const isMailConfigured = () =>
  Boolean(
    config.smtp.host &&
      config.smtp.user &&
      config.smtp.pass &&
      config.contact.to &&
      config.contact.from,
  );

// Silences the unused warning if you ever import `required` elsewhere.
export { required };
