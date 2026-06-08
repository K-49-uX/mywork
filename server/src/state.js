// In-memory counters. Resets on every redeploy / server restart.
// Swap with SQLite/Postgres later if you need real persistence.
const state = {
  siteViews: 0,
  resumeDownloads: 0,
  startedAt: new Date().toISOString(),
};

export const getState = () => ({ ...state });

export const incrementSiteViews = () => {
  state.siteViews += 1;
  return state.siteViews;
};

export const incrementResumeDownloads = () => {
  state.resumeDownloads += 1;
  return state.resumeDownloads;
};
