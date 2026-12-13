/**
 * Best-effort throttle for the public form endpoints. Server isolates do not
 * share memory, so this stops a single client hammering a form; it is not a
 * defence against a distributed botnet.
 */
const hits = new Map();

export function isRateLimited(request, { limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const ip =
    request.headers.get("cf-connecting-ip") ||
    (request.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  if (!ip) return false;

  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((time) => now - time < windowMs);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((time) => now - time < windowMs)) hits.delete(key);
    }
  }

  return recent.length > limit;
}