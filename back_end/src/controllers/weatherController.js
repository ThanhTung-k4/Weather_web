import { weatherService } from "../services/weatherService.js";
import { alertService } from "../services/alertService.js";
import { historyService } from "../services/historyService.js";
import { cache, clearCacheByPattern } from "../middleware/cache.js";
import { helpers } from "../utils/helpers.js";

export const weatherController = {
  /**
   * @swagger
   * /api/weather/current/coords:
   *   get:
   *     summary: Lấy thời tiết hiện tại theo tọa độ
   *     tags: [Weather]
   *     parameters:
   *       - in: query
   *         name: lat
   *         required: true
   *         schema:
   *           type: number
   *         description: Vĩ độ
   *       - in: query
   *         name: lon
   *         required: true
   *         schema:
   *           type: number
   *         description: Kinh độ
   *     responses:
   *       200:
   *         description: Thành công
   *       400:
   *         description: Lỗi request
   */
  async getWeatherByCoords(req, res) {
    try {
      const { lat, lon } = req.query;

      if (!lat || !lon) {
        return res.status(400).json({
          success: false,
          error: "Thiếu tham số lat hoặc lon",
        });
      }

      // Validate coordinates are in Vietnam
      if (!helpers.isValidCoordinates(parseFloat(lat), parseFloat(lon))) {
        return res.status(400).json({
          success: false,
          error: "Tọa độ không thuộc lãnh thổ Việt Nam",
        });
      }

      const weather = await weatherService.getWeatherByCoords(lat, lon);
      const alerts = await alertService.checkWeatherAlerts(weather);

      // Enhanced weather data
      const enhancedWeather = {
        ...weather,
        alerts,
        season: helpers.getSeason(),
        is_good_weather: helpers.isGoodWeather(weather),
        wind_direction: helpers.getWindDirection(weather.wind_speed),
        uv_advice: helpers.calculateUVIndex(5), // Mock UV, in real app get from API
      };

      // Lưu lịch sử (async - không chặn response)
      historyService
        .saveSearch(weather.location, weather, req.ip)
        .catch((error) => {
          console.error("History save error:", error);
        });

      res.json({
        success: true,
        data: enhancedWeather,
        cached: false,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Weather by coords error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  /**
   * @swagger
   * /api/weather/current/city/{city}:
   *   get:
   *     summary: Lấy thời tiết hiện tại theo tên thành phố
   *     tags: [Weather]
   *     parameters:
   *       - in: path
   *         name: city
   *         required: true
   *         schema:
   *           type: string
   *         description: Tên thành phố tại Việt Nam
   *     responses:
   *       200:
   *         description: Thành công
   *       404:
   *         description: Không tìm thấy thành phố
   */
  async getWeatherByCity(req, res) {
    try {
      const { city } = req.params;

      if (!city) {
        return res.status(400).json({
          success: false,
          error: "Thiếu tên thành phố",
        });
      }

      const weather = await weatherService.getWeatherByCity(city);
      const alerts = await alertService.checkWeatherAlerts(weather);

      const enhancedWeather = {
        ...weather,
        alerts,
        season: helpers.getSeason(),
        is_good_weather: helpers.isGoodWeather(weather),
      };

      // Lưu lịch sử
      historyService.saveSearch(city, weather, req.ip).catch(console.error);

      res.json({
        success: true,
        data: enhancedWeather,
        cached: false,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Weather by city error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  /**
   * @swagger
   * /api/weather/forecast/daily:
   *   get:
   *     summary: Lấy dự báo 7 ngày
   *     tags: [Weather]
   *     parameters:
   *       - in: query
   *         name: lat
   *         required: true
   *         schema:
   *           type: number
   *       - in: query
   *         name: lon
   *         required: true
   *         schema:
   *           type: number
   *     responses:
   *       200:
   *         description: Thành công
   */
  async getDailyForecast(req, res) {
    try {
      const { lat, lon } = req.query;

      if (!lat || !lon) {
        return res.status(400).json({
          success: false,
          error: "Thiếu tham số lat hoặc lon",
        });
      }

      const forecast = await weatherService.getDailyForecast(lat, lon);

      res.json({
        success: true,
        data: forecast,
        cached: false,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Daily forecast error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  /**
   * @swagger
   * /api/weather/forecast/hourly:
   *   get:
   *     summary: Lấy dự báo theo giờ (24h)
   *     tags: [Weather]
   *     parameters:
   *       - in: query
   *         name: lat
   *         required: true
   *         schema:
   *           type: number
   *       - in: query
   *         name: lon
   *         required: true
   *         schema:
   *           type: number
   *     responses:
   *       200:
   *         description: Thành công
   */
  async getHourlyForecast(req, res) {
    try {
      const { lat, lon } = req.query;

      if (!lat || !lon) {
        return res.status(400).json({
          success: false,
          error: "Thiếu tham số lat hoặc lon",
        });
      }

      const forecast = await weatherService.getHourlyForecast(lat, lon);

      res.json({
        success: true,
        data: forecast,
        cached: false,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Hourly forecast error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  /**
   * @swagger
   * /api/weather/search/{query}:
   *   get:
   *     summary: Tìm kiếm thành phố Việt Nam
   *     tags: [Weather]
   *     parameters:
   *       - in: path
   *         name: query
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Thành công
   */
  async searchCities(req, res) {
    try {
      const { query } = req.params;

      if (!query || query.length < 2) {
        return res.status(400).json({
          success: false,
          error: "Query phải có ít nhất 2 ký tự",
        });
      }

      const cities = await weatherService.searchCities(query);

      res.json({
        success: true,
        data: cities,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("City search error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  /**
   * @swagger
   * /api/weather/cities/major:
   *   get:
   *     summary: Lấy danh sách thành phố lớn Việt Nam
   *     tags: [Weather]
   *     responses:
   *       200:
   *         description: Thành công
   */
  async getMajorCities(req, res) {
    try {
      const cities = await weatherService.getMajorCities();

      res.json({
        success: true,
        data: cities,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Major cities error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  /**
   * @swagger
   * /api/weather/bulk:
   *   post:
   *     summary: Lấy thời tiết nhiều thành phố cùng lúc
   *     tags: [Weather]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               cities:
   *                 type: array
   *                 items:
   *                   type: string
   *     responses:
   *       200:
   *         description: Thành công
   */
  async getBulkWeather(req, res) {
    try {
      const { cities } = req.body;

      if (!cities || !Array.isArray(cities)) {
        return res.status(400).json({
          success: false,
          error: "Thiếu danh sách thành phố",
        });
      }

      const weatherPromises = cities.map((city) =>
        weatherService
          .getWeatherByCity(city)
          .then((weather) => ({ city, weather, success: true }))
          .catch((error) => ({ city, error: error.message, success: false }))
      );

      const results = await Promise.all(weatherPromises);

      res.json({
        success: true,
        data: results,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Bulk weather error:", error);
      res.status(400).json({
        success: false,
        error: error.message,
      });
    }
  },

  // Clear cache (admin endpoint)
  async clearCache(req, res) {
    try {
      const { pattern } = req.query;

      if (pattern) {
        clearCacheByPattern(pattern);
      } else {
        cache.flushAll();
      }

      res.json({
        success: true,
        message: pattern
          ? `Đã xóa cache với pattern: ${pattern}`
          : "Đã xóa toàn bộ cache",
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể xóa cache",
      });
    }
  },

  // Health check cho weather service
  async healthCheck(req, res) {
    try {
      // Test với Hà Nội
      await weatherService.getWeatherByCity("Hanoi");

      res.json({
        success: true,
        message: "Weather service is healthy",
        timestamp: new Date().toISOString(),
        features: {
          caching: true,
          alerts: true,
          history: true,
          forecasts: true,
        },
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Weather service is unhealthy",
        details: error.message,
      });
    }
  },
};
