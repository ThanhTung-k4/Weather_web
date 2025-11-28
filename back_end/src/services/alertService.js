// backend/src/services/alertService.js
import NodeCache from "node-cache";

const cache = new NodeCache({ stdTTL: 300 }); // 5 phút

export const alertService = {
  // Kiểm tra thời tiết nguy hiểm
  async checkWeatherAlerts(weatherData) {
    const alerts = [];

    // Cảnh báo mưa lớn
    if (
      weatherData.description.includes("mưa rất to") ||
      weatherData.description.includes("dông")
    ) {
      alerts.push({
        type: "rain",
        severity: "warning",
        title: "Cảnh báo mưa dông",
        message: `Có mưa dông tại ${weatherData.location}. Mang theo ô/áo mưa.`,
        icon: "thunderstorm",
      });
    }

    // Cảnh báo nắng nóng
    if (weatherData.temperature > 35) {
      alerts.push({
        type: "heat",
        severity: "warning",
        title: "Cảnh báo nắng nóng",
        message: `Nhiệt độ cao ${weatherData.temperature}°C. Hạn chế ra ngoài.`,
        icon: "wb_sunny",
      });
    }

    // Cảnh báo lạnh
    if (weatherData.temperature < 15) {
      alerts.push({
        type: "cold",
        severity: "info",
        title: "Trời lạnh",
        message: `Nhiệt độ thấp ${weatherData.temperature}°C. Mặc ấm.`,
        icon: "ac_unit",
      });
    }

    // Cảnh báo gió mạnh
    if (weatherData.wind_speed > 30) {
      alerts.push({
        type: "wind",
        severity: "warning",
        title: "Cảnh báo gió mạnh",
        message: `Gió mạnh ${weatherData.wind_speed} km/h. Cẩn thận khi di chuyển.`,
        icon: "air",
      });
    }

    return alerts;
  },

  // Lấy alerts cho thành phố
  async getAlertsForCity(city) {
    const cacheKey = `alerts_${city}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    // Trong thực tế, sẽ gọi API thời tiết và check alerts
    // Ở đây mock data cho demo
    const mockAlerts = [
      {
        type: "general",
        severity: "info",
        title: "Chất lượng không khí",
        message: `Chất lượng không khí tại ${city} ở mức trung bình.`,
        icon: "airwave",
      },
    ];

    cache.set(cacheKey, mockAlerts);
    return mockAlerts;
  },
};
