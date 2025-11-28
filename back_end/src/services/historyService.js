// backend/src/services/historyService.js
import { SearchHistory } from "../models/SearchHistory.js";

export const historyService = {
  // Lưu lịch sử tìm kiếm
  async saveSearch(query, weatherData, userIp = "unknown") {
    try {
      // Kiểm tra xem đã tìm kiếm thành phố này chưa
      const existing = await SearchHistory.findOne({
        where: { city: weatherData.location },
      });

      if (existing) {
        // Tăng số lần tìm kiếm
        await existing.update({
          search_count: existing.search_count + 1,
          temperature: weatherData.temperature,
          description: weatherData.description,
        });
      } else {
        // Tạo mới
        await SearchHistory.create({
          query,
          city: weatherData.location,
          lat: weatherData.lat,
          lon: weatherData.lon,
          temperature: weatherData.temperature,
          description: weatherData.description,
          user_ip: userIp,
        });
      }

      return true;
    } catch (error) {
      console.error("Error saving search history:", error);
      return false;
    }
  },

  // Lấy lịch sử tìm kiếm
  async getSearchHistory(limit = 10) {
    try {
      const history = await SearchHistory.findAll({
        order: [["updatedAt", "DESC"]],
        limit: limit,
      });

      return history;
    } catch (error) {
      console.error("Error fetching search history:", error);
      return [];
    }
  },

  // Thống kê cho biểu đồ
  async getChartData() {
    try {
      // Thống kê thành phố được tìm kiếm nhiều nhất
      const popularCities = await SearchHistory.findAll({
        attributes: [
          "city",
          [
            Sequelize.fn("SUM", Sequelize.col("search_count")),
            "total_searches",
          ],
        ],
        group: ["city"],
        order: [[Sequelize.fn("SUM", Sequelize.col("search_count")), "DESC"]],
        limit: 5,
      });

      // Thống kê nhiệt độ trung bình các thành phố
      const tempStats = await SearchHistory.findAll({
        attributes: [
          "city",
          [
            Sequelize.fn("AVG", Sequelize.col("temperature")),
            "avg_temperature",
          ],
        ],
        group: ["city"],
      });

      return {
        popular_cities: popularCities,
        temperature_stats: tempStats,
        total_searches: await SearchHistory.sum("search_count"),
      };
    } catch (error) {
      console.error("Error generating chart data:", error);
      return {};
    }
  },
};
