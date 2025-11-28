import { historyService } from "../services/historyService.js";
import { SearchHistory } from "../models/SearchHistory.js";

export const historyController = {
  // Lấy lịch sử tìm kiếm
  async getSearchHistory(req, res) {
    try {
      const { limit = 20 } = req.query;

      const history = await historyService.getSearchHistory(parseInt(limit));

      res.json({
        success: true,
        data: history,
        total: history.length,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể lấy lịch sử tìm kiếm",
      });
    }
  },

  // Lấy dữ liệu biểu đồ
  async getChartData(req, res) {
    try {
      const chartData = await historyService.getChartData();

      res.json({
        success: true,
        data: chartData,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      console.error("Chart data error:", error);
      res.status(500).json({
        success: false,
        error: "Không thể tạo dữ liệu biểu đồ",
      });
    }
  },

  // Xóa lịch sử
  async deleteSearchHistory(req, res) {
    try {
      const { id } = req.params;

      if (id === "all") {
        // Xóa tất cả lịch sử
        await SearchHistory.destroy({ where: {} });
      } else {
        // Xóa theo ID
        await SearchHistory.destroy({ where: { id } });
      }

      res.json({
        success: true,
        message: "Đã xóa lịch sử tìm kiếm",
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể xóa lịch sử",
      });
    }
  },

  // Thống kê tổng quan
  async getStats(req, res) {
    try {
      const totalSearches = (await SearchHistory.sum("search_count")) || 0;
      const uniqueCities = await SearchHistory.count({
        distinct: true,
        col: "city",
      });

      const recentSearches = await SearchHistory.findAll({
        order: [["updatedAt", "DESC"]],
        limit: 5,
      });

      res.json({
        success: true,
        data: {
          total_searches: totalSearches,
          unique_cities: uniqueCities,
          recent_searches: recentSearches,
        },
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể lấy thống kê",
      });
    }
  },
};
