import { useState, useEffect, useCallback } from "react";

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [dailyForecast, setDailyForecast] = useState([]);
  const [cities, setCities] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_BASE_URL = "http://localhost:5000/api";

  // Hàm format dữ liệu current weather
  const formatCurrentWeather = (data) => {
    return {
      temperature: data.temperature,
      feelsLike: data.feels_like,
      city: data.location,
      country: data.country,
      condition: data.description,
      description: data.description,
      icon: data.icon,
      humidity: data.humidity,
      windSpeed: data.wind_speed,
      pressure: data.pressure,
      visibility: data.visibility,
      sunrise: data.sunrise,
      sunset: data.sunset,
      lat: data.lat,
      lon: data.lon,
      alerts: data.alerts,
      season: data.season,
      isGoodWeather: data.is_good_weather,
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      }),
    };
  };

  // Hàm lấy thời tiết theo tọa độ
  const fetchWeatherByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/weather/current/coords?lat=${lat}&lon=${lon}`
      );

      if (!response.ok) {
        throw new Error("Không thể lấy dữ liệu thời tiết");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error("API trả về lỗi");
      }

      const formattedData = formatCurrentWeather(result.data);
      setCurrentWeather(formattedData);

      // Lấy forecast data
      await fetchForecastData(lat, lon);
    } catch (err) {
      setError(err.message);
      console.error("Weather API Error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Hàm lấy thời tiết theo tên thành phố
  const fetchWeatherByCity = useCallback(async (city) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${API_BASE_URL}/weather/current/city/${encodeURIComponent(city)}`
      );

      if (!response.ok) {
        throw new Error("Không tìm thấy thành phố");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.message || "API trả về lỗi");
      }

      const formattedData = formatCurrentWeather(result.data);
      setCurrentWeather(formattedData);

      // Lấy forecast data bằng coordinates
      await fetchForecastData(result.data.lat, result.data.lon);

      // Thêm vào search history
      addToSearchHistory(city);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Hàm lấy forecast data (hourly và daily)
  const fetchForecastData = async (lat, lon) => {
    try {
      // Lấy daily forecast
      const dailyResponse = await fetch(
        `${API_BASE_URL}/weather/forecast/daily?lat=${lat}&lon=${lon}`
      );

      if (dailyResponse.ok) {
        const dailyResult = await dailyResponse.json();
        if (dailyResult.success && dailyResult.data) {
          setDailyForecast(dailyResult.data);
        }
      }

      // Lấy hourly forecast
      const hourlyResponse = await fetch(
        `${API_BASE_URL}/weather/forecast/hourly?lat=${lat}&lon=${lon}`
      );

      if (hourlyResponse.ok) {
        const hourlyResult = await hourlyResponse.json();
        if (hourlyResult.success && hourlyResult.data) {
          setHourlyForecast(hourlyResult.data);
        }
      }
    } catch (err) {
      console.error("Forecast API Error:", err);
    }
  };

  // Hàm tìm kiếm thành phố Việt Nam
  const searchCities = useCallback(async (query) => {
    if (!query.trim()) return [];

    try {
      const response = await fetch(
        `${API_BASE_URL}/weather/search/${encodeURIComponent(query)}`
      );

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          return result.data || [];
        }
      }
    } catch (err) {
      console.error("Search API Error:", err);
    }

    return [];
  }, []);

  // Hàm lấy danh sách thành phố lớn
  const fetchMajorCities = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/weather/cities/major`);

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setCities(result.data || []);
        }
      }
    } catch (err) {
      console.error("Cities API Error:", err);
    }
  }, []);

  // Hàm lấy lịch sử tìm kiếm
  const fetchSearchHistory = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/history/searches`);

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setSearchHistory(result.data || []);
        }
      }
    } catch (err) {
      console.error("History API Error:", err);
    }
  }, []);

  // Hàm thêm vào lịch sử tìm kiếm
  const addToSearchHistory = useCallback(async (city) => {
    try {
      // Cập nhật local state trước
      setSearchHistory((prev) => {
        const filtered = prev.filter((item) => item !== city);
        return [city, ...filtered].slice(0, 10); // Giữ 10 mục gần nhất
      });

      // TODO: Gọi API để lưu lịch sử nếu backend hỗ trợ
    } catch (err) {
      console.error("Add to history error:", err);
    }
  }, []);
  // Trong useWeather hook - thêm function này
  const removeFromSearchHistory = useCallback(async (city) => {
    try {
      if (city === "all") {
        // Xóa toàn bộ lịch sử
        setSearchHistory([]);
      } else {
        // Xóa 1 thành phố cụ thể
        setSearchHistory((prev) => prev.filter((item) => item !== city));
      }

      // TODO: Gọi API để xóa lịch sử nếu backend hỗ trợ
    } catch (err) {
      console.error("Remove from history error:", err);
    }
  }, []);
  // Hàm lấy cảnh báo thời tiết
  const fetchWeatherAlerts = useCallback(async (city) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/alerts/city/${encodeURIComponent(city)}`
      );

      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          return result.data || [];
        }
      }
    } catch (err) {
      console.error("Alerts API Error:", err);
    }

    return [];
  }, []);

  // Hàm lấy vị trí hiện tại
  const getCurrentLocation = useCallback(() => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchWeatherByCoords(latitude, longitude);
        },
        (err) => {
          setError("Không thể lấy vị trí hiện tại");
          setLoading(false);
          // Mặc định lấy thời tiết Hà Nội
          fetchWeatherByCity("Hà Nội");
        }
      );
    } else {
      setError("Trình duyệt không hỗ trợ Geolocation");
      fetchWeatherByCity("Hà Nội");
    }
  }, [fetchWeatherByCoords, fetchWeatherByCity]);

  // Lấy dữ liệu khi component mount
  useEffect(() => {
    getCurrentLocation();
    fetchMajorCities();
    fetchSearchHistory();
  }, [getCurrentLocation, fetchMajorCities, fetchSearchHistory]);

  return {
    currentWeather,
    hourlyForecast,
    dailyForecast,
    cities,
    searchHistory,
    loading,
    error,
    fetchWeatherByCoords,
    fetchWeatherByCity,
    searchCities,
    fetchWeatherAlerts,
    getCurrentLocation,
    removeFromSearchHistory,
  };
};
