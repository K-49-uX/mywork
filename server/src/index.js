import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { config } from "./config.js";

import contactRouter from "./routes/contact.js";
import viewsRouter from "./routes/views.js";
import blogRouter from "./routes/blog.js";
import resumeRouter from "./routes/resume.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
// CLIENT_DIST overrides the path; default points at the sibling Vite build.
const clientDist = resolve(
  process.env.CLIENT_DIST ?? join(__dirname, "..", "..", "kevin-portfolio", "dist"),
);
const hasClient = existsSync(join(clientDist, "index.html"));

const app = express();

app.set("trust proxy", 1); // Render sits behind a proxy
// Helmet's default CSP can block Vite assets; relax it for the static bundle.
app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
// CORS: always allow same-origin (the bundled frontend talks to /api on
// the same host); otherwise honour the configured allowlist.
app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true);
      if (config.corsOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
    credentials: false,
  }),
);
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (!origin || res.getHeader("Access-Control-Allow-Origin")) return next();
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    return next();
  }
  if (originHost !== req.headers.host) return next();
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
    res.setHeader(
      "Access-Control-Allow-Headers",
      req.headers["access-control-request-headers"] ?? "Content-Type",
    );
    return res.sendStatus(204);
  }
  next();
});
app.use(express.json({ limit: "32kb" }));
app.use(morgan(config.nodeEnv === "production" ? "combined" : "dev"));

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    env: config.nodeEnv,
    time: new Date().toISOString(),
    client: hasClient ? "served" : "missing",
  });
});

app.use("/api/contact", contactRouter);
app.use("/api/views", viewsRouter);
app.use("/api/blog", blogRouter);
app.use("/api/resume", resumeRouter);

// --- Static frontend ---------------------------------------------------------
if (hasClient) {
  app.use(
    express.static(clientDist, {
      index: false,
      maxAge: "1y",
      setHeaders(res, path) {
        if (path.endsWith("index.html")) {
          res.setHeader("Cache-Control", "no-cache");
        }
      },
    }),
  );

  // SPA fallback: anything that isn't /api/* returns index.html
  app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.sendFile(join(clientDist, "index.html"));
  });
} else {
  console.warn(
    `[client] No build found at ${clientDist}. Run \`npm run build\` in kevin-portfolio/ before starting in production.`,
  );
}

// 404 for /api/* routes that didn't match
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.status ?? 500;
  res.status(status).json({ error: err.message || "Internal Server Error" });
});

app.listen(config.port, () => {
  console.log(
    `API listening on http://localhost:${config.port} [${config.nodeEnv}]`,
  );
  if (hasClient) console.log(`Serving frontend from ${clientDist}`);
});
