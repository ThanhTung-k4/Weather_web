import { alertService } from "../services/alertService.js";
import { WeatherAlert } from "../models/WeatherAlert.js";

export const alertController = {
  // Lấy alerts cho thành phố
  async getCityAlerts(req, res) {
    try {
      const { city } = req.params;

      if (!city) {
        return res.status(400).json({
          success: false,
          error: "Thiếu tên thành phố",
        });
      }

      const alerts = await alertService.getAlertsForCity(city);

      // Lấy alerts từ database
      const dbAlerts = await WeatherAlert.findAll({
        where: {
          city: city,
          is_active: true,
          start_time: { [Sequelize.Op.lte]: new Date() },
          end_time: { [Sequelize.Op.gte]: new Date() },
        },
        order: [["severity", "DESC"]],
      });

      const allAlerts = [...alerts, ...dbAlerts.map((alert) => alert.toJSON())];

      res.json({
        success: true,
        data: allAlerts,
        total: allAlerts.length,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể lấy cảnh báo",
      });
    }
  },

  // Subscribe to alerts
  async subscribeToAlerts(req, res) {
    try {
      const { city, email } = req.body;

      if (!city) {
        return res.status(400).json({
          success: false,
          error: "Thiếu tên thành phố",
        });
      }

      // Trong thực tế, sẽ lưu subscription vào database
      // Ở đây trả về mock response

      res.json({
        success: true,
        data: {
          city: city,
          subscribed: true,
          subscription_id: `sub_${Date.now()}`,
          message: `Đã đăng ký nhận cảnh báo thời tiết cho ${city}`,
        },
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể đăng ký cảnh báo",
      });
    }
  },

  // Tạo alert mới (admin)
  async createAlert(req, res) {
    try {
      const {
        city,
        alert_type,
        severity,
        title,
        message,
        icon,
        hours = 24,
      } = req.body;

      if (!city || !title || !message) {
        return res.status(400).json({
          success: false,
          error: "Thiếu thông tin bắt buộc",
        });
      }

      const startTime = new Date();
      const endTime = new Date(startTime.getTime() + hours * 60 * 60 * 1000);

      const alert = await WeatherAlert.create({
        city,
        alert_type: alert_type || "general",
        severity: severity || "info",
        title,
        message,
        icon: icon || "warning",
        start_time: startTime,
        end_time: endTime,
      });

      // Gửi realtime alert qua WebSocket
      // io.to(city).emit('weather_alert', alert);

      res.json({
        success: true,
        data: alert,
        message: "Đã tạo cảnh báo thành công",
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể tạo cảnh báo",
      });
    }
  },

  // Lấy tất cả alerts active
  async getAllActiveAlerts(req, res) {
    try {
      const alerts = await WeatherAlert.findAll({
        where: {
          is_active: true,
          start_time: { [Sequelize.Op.lte]: new Date() },
          end_time: { [Sequelize.Op.gte]: new Date() },
        },
        order: [
          ["severity", "DESC"],
          ["createdAt", "DESC"],
        ],
      });

      res.json({
        success: true,
        data: alerts,
        total: alerts.length,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Không thể lấy danh sách cảnh báo",
      });
    }
  },
};
