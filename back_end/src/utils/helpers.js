// Helper functions
export const helpers = {
  // Format temperature với icon nhiệt độ
  formatTemperature(temp) {
    if (temp > 30) return { temp, icon: "🔥", level: "hot" };
    if (temp > 25) return { temp, icon: "☀️", level: "warm" };
    if (temp > 20) return { temp, icon: "⛅", level: "mild" };
    if (temp > 15) return { temp, icon: "🌤️", level: "cool" };
    return { temp, icon: "❄️", level: "cold" };
  },

  // Tính chỉ số UV
  calculateUVIndex(uv) {
    if (uv <= 2) return { level: "Thấp", protection: "Không cần bảo vệ" };
    if (uv <= 5) return { level: "Trung bình", protection: "Mũ, kính râm" };
    if (uv <= 7) return { level: "Cao", protection: "Kem chống nắng SPF 30+" };
    if (uv <= 10) return { level: "Rất cao", protection: "Hạn chế ra ngoài" };
    return { level: "Cực cao", protection: "Ở trong nhà" };
  },

  // Format wind direction
  getWindDirection(degrees) {
    const directions = [
      "Bắc",
      "Đông Bắc",
      "Đông",
      "Đông Nam",
      "Nam",
      "Tây Nam",
      "Tây",
      "Tây Bắc",
    ];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  },

  // Kiểm tra thời tiết đẹp
  isGoodWeather(weatherData) {
    const goodConditions = ["clear", "sunny", "partly cloudy"];
    const isGood = goodConditions.some((condition) =>
      weatherData.description.toLowerCase().includes(condition)
    );
    const tempGood =
      weatherData.temperature >= 20 && weatherData.temperature <= 30;

    return isGood && tempGood;
  },

  // Tính cảm giác nhiệt độ (wind chill/heat index)
  calculateFeelsLike(temp, humidity, windSpeed) {
    // Simple approximation
    if (temp >= 27) {
      // Heat index approximation
      return Math.round(temp + 0.1 * humidity - 0.1 * windSpeed);
    } else if (temp <= 10) {
      // Wind chill approximation
      return Math.round(temp - 0.1 * windSpeed);
    }
    return temp;
  },

  // Validate coordinates
  isValidCoordinates(lat, lon) {
    return (
      lat >= 8.0 &&
      lat <= 23.0 && // Vietnam latitude range
      lon >= 102.0 &&
      lon <= 110.0 // Vietnam longitude range
    );
  },

  // Get season based on month
  getSeason(month = new Date().getMonth() + 1) {
    if (month >= 2 && month <= 4) return "Xuân";
    if (month >= 5 && month <= 7) return "Hạ";
    if (month >= 8 && month <= 10) return "Thu";
    return "Đông";
  },
};
