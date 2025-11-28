const API_BASE_URL = "http://localhost:5000/api";

// Helper function để thử lại request
const fetchWithRetry = async (url, options = {}, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (response.status === 429) {
        // Nếu bị rate limit, đợi một chút rồi thử lại
        await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
        continue;
      }
      return response;
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
};

export const weatherService = {
  async getWeatherByCoords(lat, lon) {
    try {
      const response = await fetchWithRetry(
        `${API_BASE_URL}/weather/current/coords?lat=${lat}&lon=${lon}`
      );

      if (!response.ok) {
        // Nếu vẫn bị rate limit sau retry, throw error
        if (response.status === 429) {
          throw new Error("Quá nhiều yêu cầu. Vui lòng thử lại sau.");
        }
        throw new Error("Không thể lấy dữ liệu thời tiết");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // ... các methods khác giữ nguyên, nhưng dùng fetchWithRetry
  async getWeatherByCity(city) {
    try {
      const response = await fetchWithRetry(
        `${API_BASE_URL}/weather/current/city/${encodeURIComponent(city)}`
      );

      if (!response.ok) throw new Error("Không tìm thấy thành phố");

      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  async getDailyForecast(lat, lon) {
    try {
      const response = await fetchWithRetry(
        `${API_BASE_URL}/weather/forecast/daily?lat=${lat}&lon=${lon}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error("Không thể lấy dữ liệu dự báo");
    }
  },

  async getHourlyForecast(lat, lon) {
    try {
      const response = await fetchWithRetry(
        `${API_BASE_URL}/weather/forecast/hourly?lat=${lat}&lon=${lon}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error("Không thể lấy dự báo theo giờ");
    }
  },

  async searchCities(query) {
    try {
      const response = await fetchWithRetry(
        `${API_BASE_URL}/weather/search/${encodeURIComponent(query)}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error("Không thể tìm kiếm thành phố");
    }
  },
};
