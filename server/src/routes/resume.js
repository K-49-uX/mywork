import { Router } from "express";
import { config } from "../config.js";
import { getState, incrementResumeDownloads } from "../state.js";

const router = Router();

router.get("/stats", (_req, res) => {
  const { resumeDownloads } = getState();
  res.json({ downloads: resumeDownloads });
});

// Hit by frontend just before triggering the actual download.
router.post("/track", (_req, res) => {
  const downloads = incrementResumeDownloads();
  res.json({ downloads });
});

// Optional: server-side redirect (so the count is guaranteed to increment).
router.get("/download", (_req, res) => {
  incrementResumeDownloads();
  res.redirect(302, config.resumeUrl);
});

export default router;
