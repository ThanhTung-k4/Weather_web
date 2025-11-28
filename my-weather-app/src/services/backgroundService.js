export const backgroundService = {
  // Map thời tiết sang ảnh nền
  getBackgroundImage(weatherData) {
    if (!weatherData) return "/sun.jpeg";

    const description = weatherData.description.toLowerCase();
    const icon = weatherData.icon;
    const isDaytime = this.isDaytime();

    // Dựa vào description và icon để chọn ảnh nền
    if (
      description.includes("mưa") ||
      description.includes("rain") ||
      icon.includes("rainy")
    ) {
      return "/rain.jpeg";
    }

    if (
      description.includes("dông") ||
      description.includes("thunderstorm") ||
      icon.includes("thunderstorm")
    ) {
      return "/rain.jpeg";
    }

    if (
      description.includes("mây") ||
      description.includes("cloud") ||
      icon.includes("cloud")
    ) {
      return "/cloud.jpeg";
    }

    if (!isDaytime || icon.includes("night")) {
      return "/night.jpeg";
    }

    if (
      description.includes("nắng") ||
      description.includes("sunny") ||
      description.includes("clear")
    ) {
      return "/sun.jpeg";
    }

    // Mặc định
    return isDaytime ? "/sun.jpeg" : "/night.jpeg";
  },

  // Kiểm tra ban ngày hay ban đêm
  isDaytime() {
    const hour = new Date().getHours();
    return hour >= 6 && hour < 18;
  },
};
