type Bucket = {
  count: number;
  resetAt: number;
};

const store = new Map<string, Bucket>();

export function applyRateLimit(key: string, limit = 10, windowMs = 60000) {
  const now = Date.now();
  const existing = store.get(key);

  if (!existing || existing.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { success: true, remaining: limit - 1 };
  }

  if (existing.count >= limit) {
    return { success: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return { success: true, remaining: limit - existing.count };
}
