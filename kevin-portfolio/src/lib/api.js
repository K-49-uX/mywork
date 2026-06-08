const BASE = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

const url = (path) => `${BASE}${path}`;

async function request(path, options = {}) {
  const res = await fetch(url(path), {
    headers: { "Content-Type": "application/json", ...(options.headers ?? {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed: ${res.status}`);
    err.status = res.status;
    err.details = data.details;
    throw err;
  }
  return data;
}

export const api = {
  health: () => request("/api/health"),
  sendContact: (payload) =>
    request("/api/contact", { method: "POST", body: JSON.stringify(payload) }),
  getViews: () => request("/api/views"),
  trackView: () => request("/api/views", { method: "POST" }),
  getPosts: () => request("/api/blog"),
  getPost: (slug) => request(`/api/blog/${encodeURIComponent(slug)}`),
  trackResume: () => request("/api/resume/track", { method: "POST" }),
};
