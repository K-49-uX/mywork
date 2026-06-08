import { Router } from "express";
import rateLimit from "express-rate-limit";
import nodemailer from "nodemailer";
import { z } from "zod";
import { config, isMailConfigured } from "../config.js";

const router = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages. Please try again later." },
});

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(200),
  subject: z.string().trim().min(1).max(200).optional(),
  message: z.string().trim().min(10).max(5000),
  // honeypot — bots fill it; real users don't see it
  website: z.string().max(0).optional().or(z.literal("")),
});

let transporter = null;
const getTransporter = () => {
  if (transporter) return transporter;
  if (!isMailConfigured()) return null;
  transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: { user: config.smtp.user, pass: config.smtp.pass },
  });
  return transporter;
};

router.post("/", limiter, async (req, res, next) => {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid payload",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const { name, email, subject, message, website } = parsed.data;
    if (website) return res.status(200).json({ ok: true }); // silent drop for bots

    const tx = getTransporter();
    if (!tx) {
      // Mail not configured (e.g. local dev without SMTP) — log and accept.
      console.log("[contact] (mail disabled) message received:", {
        name,
        email,
        subject,
        message,
      });
      return res.json({ ok: true, delivered: false });
    }

    await tx.sendMail({
      from: config.contact.from,
      to: config.contact.to,
      replyTo: `${name} <${email}>`,
      subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] Message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;line-height:1.5">
          <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
          ${subject ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ""}
          <hr/>
          <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
        </div>
      `,
    });

    res.json({ ok: true, delivered: true });
  } catch (err) {
    next(err);
  }
});

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

export default router;
