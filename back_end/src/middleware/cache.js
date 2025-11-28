import NodeCache from "node-cache";

export const cache = new NodeCache({
  stdTTL: 600, // 10 minutes default
  checkperiod: 120, // Check for expired keys every 2 minutes
});

// Middleware caching cho Express
export const cacheMiddleware = (duration = 300) => {
  return (req, res, next) => {
    const key = `__express__${req.originalUrl}` || req.url;
    const cachedBody = cache.get(key);

    if (cachedBody) {
      console.log(`✅ Serving from cache: ${key}`);
      return res.json(cachedBody);
    } else {
      // Override res.json to cache response
      const originalJson = res.json;
      res.json = function (body) {
        if (res.statusCode === 200 && body.success !== false) {
          console.log(`💾 Caching response: ${key}`);
          cache.set(key, body, duration);
        }
        originalJson.call(this, body);
      };
      next();
    }
  };
};

// Clear cache by pattern
export const clearCacheByPattern = (pattern) => {
  const keys = cache.keys();
  const keysToDelete = keys.filter((key) => key.includes(pattern));
  keysToDelete.forEach((key) => cache.del(key));
  console.log(
    `🗑️ Cleared ${keysToDelete.length} cache entries for pattern: ${pattern}`
  );
};
