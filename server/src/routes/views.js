import { Router } from "express";
import { getState, incrementSiteViews } from "../state.js";

const router = Router();

router.get("/", (_req, res) => {
  const { siteViews } = getState();
  res.json({ views: siteViews });
});

router.post("/", (_req, res) => {
  const views = incrementSiteViews();
  res.json({ views });
});

export default router;
