import axios from "axios";
import NodeCache from "node-cache";

const cache = new NodeCache({ stdTTL: 600 }); // Cache 10 phút

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Danh sách thành phố lớn Việt Nam
const VIETNAM_MAJOR_CITIES = [
  { name: "Hà Nội", lat: 21.0278, lon: 105.8342 },
  { name: "TP.Hồ Chí Minh", lat: 10.8231, lon: 106.6297 },
  { name: "Đà Nẵng", lat: 16.0544, lon: 108.2022 },
  { name: "Hải Phòng", lat: 20.8449, lon: 106.6881 },
  { name: "Cần Thơ", lat: 10.0458, lon: 105.7469 },
  { name: "Nha Trang", lat: 12.2388, lon: 109.1961 },
  { name: "Huế", lat: 16.4637, lon: 107.5909 },
  { name: "Vũng Tàu", lat: 10.4043, lon: 107.1419 },
  { name: "Đà Lạt", lat: 11.9404, lon: 108.4583 },
  { name: "Quy Nhơn", lat: 13.7824, lon: 109.2197 },
];

export const weatherService = {
  async getWeatherByCoords(lat, lon) {
    const cacheKey = `weather_${lat}_${lon}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(
        `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric&lang=vi`
      );

      const data = response.data;

      // Kiểm tra có phải Việt Nam không
      if (data.sys.country !== "VN") {
        throw new Error("Chỉ hỗ trợ địa điểm tại Việt Nam");
      }

      const weatherData = this.transformWeatherData(data);
      cache.set(cacheKey, weatherData);

      return weatherData;
    } catch (error) {
      if (error.response?.status === 401) {
        throw new Error("API Key không hợp lệ. Vui lòng kiểm tra lại.");
      }
      if (error.response?.status === 404) {
        throw new Error("Không tìm thấy địa điểm này tại Việt Nam");
      }
      throw new Error("Lỗi kết nối đến dịch vụ thời tiết");
    }
  },

  async getWeatherByCity(cityName) {
    const cacheKey = `weather_city_${cityName}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(
        `${BASE_URL}/weather?q=${cityName},VN&appid=${OPENWEATHER_API_KEY}&units=metric&lang=vi`
      );

      const data = response.data;
      const weatherData = this.transformWeatherData(data);
      cache.set(cacheKey, weatherData);

      return weatherData;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error(`Không tìm thấy thành phố "${cityName}" tại Việt Nam`);
      }
      throw new Error("Lỗi kết nối đến dịch vụ thời tiết");
    }
  },

  async getDailyForecast(lat, lon) {
    const cacheKey = `forecast_daily_${lat}_${lon}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric&lang=vi`
      );

      const forecast = this.transformDailyForecast(response.data);
      cache.set(cacheKey, forecast);

      return forecast;
    } catch (error) {
      throw new Error("Không thể lấy dự báo thời tiết");
    }
  },

  async getHourlyForecast(lat, lon) {
    const cacheKey = `forecast_hourly_${lat}_${lon}`;
    const cached = cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(
        `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric&lang=vi`
      );

      const forecast = this.transformHourlyForecast(response.data);
      cache.set(cacheKey, forecast);

      return forecast;
    } catch (error) {
      throw new Error("Không thể lấy dự báo theo giờ");
    }
  },

  transformWeatherData(data) {
    const vietnamCityNames = {
      Hanoi: "Hà Nội",
      "Ho Chi Minh City": "TP.Hồ Chí Minh",
      "Da Nang": "Đà Nẵng",
      Haiphong: "Hải Phòng",
      "Can Tho": "Cần Thơ",
      "Nha Trang": "Nha Trang",
      "Vung Tau": "Vũng Tàu",
      Dalat: "Đà Lạt",
      Hue: "Huế",
    };

    const cityName = vietnamCityNames[data.name] || data.name;

    return {
      location: cityName,
      temperature: Math.round(data.main.temp),
      feels_like: Math.round(data.main.feels_like),
      description: data.weather[0].description,
      icon: this.mapIconCode(data.weather[0].icon),
      humidity: data.main.humidity,
      wind_speed: Math.round(data.wind.speed * 3.6), // m/s to km/h
      pressure: data.main.pressure,
      visibility: (data.visibility / 1000).toFixed(1),
      sunrise: this.formatTime(data.sys.sunrise),
      sunset: this.formatTime(data.sys.sunset),
      lat: data.coord.lat,
      lon: data.coord.lon,
      country: data.sys.country,
    };
  },

  transformDailyForecast(data) {
    // Nhóm forecast theo ngày
    const dailyData = {};

    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString("vi-VN");

      if (!dailyData[date]) {
        dailyData[date] = {
          min_temp: Math.round(item.main.temp_min),
          max_temp: Math.round(item.main.temp_max),
          icon: this.mapIconCode(item.weather[0].icon),
          description: item.weather[0].description,
          date: date,
        };
      } else {
        dailyData[date].min_temp = Math.min(
          dailyData[date].min_temp,
          Math.round(item.main.temp_min)
        );
        dailyData[date].max_temp = Math.max(
          dailyData[date].max_temp,
          Math.round(item.main.temp_max)
        );
      }
    });

    return Object.values(dailyData).slice(0, 7);
  },

  transformHourlyForecast(data) {
    return data.list.slice(0, 8).map((item) => ({
      time: new Date(item.dt * 1000).toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      temperature: Math.round(item.main.temp),
      icon: this.mapIconCode(item.weather[0].icon),
      description: item.weather[0].description,
    }));
  },

  mapIconCode(iconCode) {
    const iconMap = {
      "01d": "sunny",
      "01n": "clear_night",
      "02d": "partly_cloudy_day",
      "02n": "partly_cloudy_night",
      "03d": "cloud",
      "03n": "cloud",
      "04d": "cloudy",
      "04n": "cloudy",
      "09d": "rainy",
      "09n": "rainy",
      "10d": "rainy",
      "10n": "rainy",
      "11d": "thunderstorm",
      "11n": "thunderstorm",
      "13d": "weather_snowy",
      "13n": "weather_snowy",
      "50d": "foggy",
      "50n": "foggy",
    };
    return iconMap[iconCode] || "partly_cloudy_day";
  },

  formatTime(timestamp) {
    return new Date(timestamp * 1000).toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  },

  async searchCities(query) {
    const searchTerm = query.toLowerCase();
    const results = VIETNAM_MAJOR_CITIES.filter((city) =>
      city.name.toLowerCase().includes(searchTerm)
    );

    return results.slice(0, 5);
  },

  async getMajorCities() {
    // Lấy thời tiết cho tất cả thành phố lớn
    const citiesWeather = await Promise.all(
      VIETNAM_MAJOR_CITIES.map(async (city) => {
        try {
          const weather = await this.getWeatherByCoords(city.lat, city.lon);
          return {
            ...city,
            temperature: weather.temperature,
            description: weather.description,
            icon: weather.icon,
          };
        } catch (error) {
          return {
            ...city,
            temperature: "N/A",
            description: "Không có dữ liệu",
            icon: "cloud",
          };
        }
      })
    );

    return citiesWeather;
  },
};
