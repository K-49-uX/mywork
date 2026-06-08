import { Router } from "express";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const router = Router();
const __dirname = dirname(fileURLToPath(import.meta.url));
const postsPath = join(__dirname, "..", "data", "posts.json");

let cache = null;
const loadPosts = async () => {
  if (cache) return cache;
  const raw = await readFile(postsPath, "utf8");
  cache = JSON.parse(raw);
  return cache;
};

router.get("/", async (_req, res, next) => {
  try {
    const posts = await loadPosts();
    res.json(
      posts.map(({ body: _body, ...meta }) => meta).sort((a, b) =>
        b.publishedAt.localeCompare(a.publishedAt),
      ),
    );
  } catch (err) {
    next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const posts = await loadPosts();
    const post = posts.find((p) => p.slug === req.params.slug);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    next(err);
  }
});

export default router;
