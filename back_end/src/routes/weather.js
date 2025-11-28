// back_end/src/routes/weather.js
import express from "express";
import { weatherController } from "../controllers/weatherController.js";
import { cacheMiddleware } from "../middleware/cache.js";
import {
  rateLimitMiddleware,
  searchRateLimit,
} from "../middleware/rateLimit.js"; // Sửa import này

const router = express.Router();

// Apply rate limiting to all routes
router.use(rateLimitMiddleware);

// Lấy thời tiết theo tọa độ (cached 5 phút)
router.get(
  "/current/coords",
  cacheMiddleware(300),
  weatherController.getWeatherByCoords
);

// Lấy thời tiết theo tên thành phố (cached 5 phút)
router.get(
  "/current/city/:city",
  cacheMiddleware(300),
  weatherController.getWeatherByCity
);

// Lấy dự báo 7 ngày (cached 30 phút)
router.get(
  "/forecast/daily",
  cacheMiddleware(1800),
  weatherController.getDailyForecast
);

// Lấy dự báo theo giờ (cached 15 phút)
router.get(
  "/forecast/hourly",
  cacheMiddleware(900),
  weatherController.getHourlyForecast
);

// Tìm kiếm thành phố Việt Nam (strict rate limit)
router.get("/search/:query", searchRateLimit, weatherController.searchCities);

// Lấy danh sách thành phố lớn (cached 1 giờ)
router.get(
  "/cities/major",
  cacheMiddleware(3600),
  weatherController.getMajorCities
);

// Lấy thời tiết nhiều thành phố
router.post("/bulk", weatherController.getBulkWeather);

// Health check
router.get("/health", weatherController.healthCheck);

// Clear cache (admin)
router.delete("/cache", weatherController.clearCache);

export default router;
