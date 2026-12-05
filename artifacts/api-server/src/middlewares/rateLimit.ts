import type { RequestHandler } from "express";

/**
 * Small in-memory fixed-window limiter. Photo analysis spends the owner's
 * OpenAI credits, so a public URL must not let one visitor (or a script) run
 * unlimited analyses. Two caps apply: per client IP and for the whole server.
 * State is per process and resets on restart, which is fine for one instance.
 */
export function rateLimit(opts: { name: string; perIp: number; global: number; windowMs: number }): RequestHandler {
  const hits = new Map<string, { count: number; resetAt: number }>();
  let total = { count: 0, resetAt: 0 };

  return (req, res, next) => {
    const now = Date.now();
    if (now >= total.resetAt) total = { count: 0, resetAt: now + opts.windowMs };
    if (hits.size > 10_000) {
      for (const [k, v] of hits) if (now >= v.resetAt) hits.delete(k);
    }
    const key = req.ip ?? "unknown";
    let entry = hits.get(key);
    if (!entry || now >= entry.resetAt) {
      entry = { count: 0, resetAt: now + opts.windowMs };
      hits.set(key, entry);
    }
    if (entry.count >= opts.perIp || total.count >= opts.global) {
      const retryAfter = Math.ceil(((entry.count >= opts.perIp ? entry.resetAt : total.resetAt) - now) / 1000);
      res.setHeader("Retry-After", String(retryAfter));
      res.status(429).json({ error: `Too many ${opts.name} requests. Try again in ${Math.ceil(retryAfter / 60)} minute(s).` });
      return;
    }
    entry.count++;
    total.count++;
    next();
  };
}

const num = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : d);

/** Photo analysis (OpenAI calls). Override with PHOTO_LIMIT_PER_IP / PHOTO_LIMIT_GLOBAL per hour. */
export const photoLimit = rateLimit({
  name: "photo analysis",
  perIp: num(process.env.PHOTO_LIMIT_PER_IP, 60),
  global: num(process.env.PHOTO_LIMIT_GLOBAL, 600),
  windowMs: 60 * 60 * 1000,
});

/** Creating checks and running demo cases (database writes). */
export const writeLimit = rateLimit({
  name: "check",
  perIp: num(process.env.WRITE_LIMIT_PER_IP, 120),
  global: num(process.env.WRITE_LIMIT_GLOBAL, 3000),
  windowMs: 60 * 60 * 1000,
});
