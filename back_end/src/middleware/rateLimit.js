import NodeCache from "node-cache";

const rateLimitCache = new NodeCache({ stdTTL: 900 }); // 15 minutes

// Tăng giới hạn request lên
export const rateLimitMiddleware = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const key = `rate_limit_${ip}`;

  const current = rateLimitCache.get(key) || {
    count: 0,
    firstRequest: Date.now(),
  };
  const windowStart = current.firstRequest;
  const now = Date.now();

  // Reset if window has passed (15 minutes)
  if (now - windowStart > 15 * 60 * 1000) {
    current.count = 0;
    current.firstRequest = now;
  }

  // TĂNG GIỚI HẠN: 1000 requests per 15 minutes (thay vì 100)
  if (current.count >= 1000) {
    return res.status(429).json({
      success: false,
      error: "Quá nhiều yêu cầu. Vui lòng thử lại sau 15 phút.",
    });
  }

  // Increment count
  current.count++;
  rateLimitCache.set(key, current);

  // Add headers for client information
  res.set({
    "X-RateLimit-Limit": "1000",
    "X-RateLimit-Remaining": Math.max(0, 1000 - current.count),
    "X-RateLimit-Reset": Math.ceil((windowStart + 15 * 60 * 1000) / 1000),
  });

  next();
};

// Tăng giới hạn search
export const searchRateLimit = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const key = `search_limit_${ip}`;

  const current = rateLimitCache.get(key) || {
    count: 0,
    firstRequest: Date.now(),
  };
  const windowStart = current.firstRequest;
  const now = Date.now();

  // Reset if window has passed (15 minutes)
  if (now - windowStart > 15 * 60 * 1000) {
    current.count = 0;
    current.firstRequest = now;
  }

  // TĂNG GIỚI HẠN: 100 searches per 15 minutes (thay vì 30)
  if (current.count >= 100) {
    return res.status(429).json({
      success: false,
      error: "Quá nhiều yêu cầu tìm kiếm. Vui lòng thử lại sau 15 phút.",
    });
  }

  // Increment count
  current.count++;
  rateLimitCache.set(key, current);

  res.set({
    "X-RateLimit-Limit": "100",
    "X-RateLimit-Remaining": Math.max(0, 100 - current.count),
  });

  next();
};
