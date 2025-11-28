import React, { useState, useEffect } from 'react';
import WeatherHeader from './components/layout/WeatherHeader';
import CurrentWeather from './components/weather/CurrentWeather';
import HourlyForecast from './components/weather/HourlyForecast';
import SevenDayForecast from './components/weather/SevenDayForecast';
import WeatherDetails from './components/weather/WeatherDetails';
import VietnamWeatherMap from './components/weather/VietnamWeatherMap';
import AppFooter from './components/layout/AppFooter';
import LoadingSpinner from './components/common/LoadingSpinner';
import { useWeather } from './hooks/useWeather';
import { backgroundService } from './services/backgroundService';

function App() {
  const {
    currentWeather,
    hourlyForecast,
    dailyForecast,
    loading,
    error,
    fetchWeatherByCoords,
    fetchWeatherByCity,
    getCurrentLocation,
    searchCities
  } = useWeather();

  const [backgroundImage, setBackgroundImage] = useState('/sun.jpeg');

  // Update background image when weather changes
  useEffect(() => {
    if (currentWeather) {
      const bgImage = backgroundService.getBackgroundImage(currentWeather);
      setBackgroundImage(bgImage);
    }
  }, [currentWeather]);

  const handleSearch = async (city) => {
    await fetchWeatherByCity(city);
  };

  const handleMapLocationSelect = async (lat, lon) => {
    await fetchWeatherByCoords(lat, lon);
  };

  const handleReload = () => {
    getCurrentLocation();
  };

  return (
    <div 
      className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300 font-display"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Giảm độ mờ overlay để hiển thị rõ hình nền */}
      <div className="min-h-screen bg-black/10 dark:bg-black/20">
        
        <WeatherHeader 
          onSearch={handleSearch}
          currentWeather={currentWeather}
          loading={loading}
          searchCities={searchCities}
        />

        <main className="mx-auto max-w-7xl px-4 pb-12">
          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-100/90 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-xl backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-red-500">error</span>
                  <p className="text-red-700 dark:text-red-300">{error}</p>
                </div>
                <button 
                  onClick={handleReload}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Thử lại
                </button>
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && !currentWeather && <LoadingSpinner />}

          {/* Hero Section với current weather summary */}
          {currentWeather && (
            <section className="relative py-8 mb-8">
              <div className="flex flex-col items-center gap-4 text-center">
                <h1 className="text-5xl font-black leading-tight tracking-tighter text-white md:text-7xl drop-shadow-lg">
                  {currentWeather.temperature}°C
                </h1>
                <h2 className="text-base font-normal text-white/90 md:text-lg drop-shadow-lg max-w-2xl">
                  {currentWeather.condition} in {currentWeather.city}, {currentWeather.country}. Today, the high will be {currentWeather.temperature + 2}°C and the low will be {currentWeather.temperature - 2}°C.
                </h2>
              </div>
            </section>
          )}

          {/* Weather Content */}
          {currentWeather && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Left Column */}
                <div className="flex flex-col gap-8 lg:col-span-2">
                  <CurrentWeather 
                    weatherData={currentWeather} 
                    loading={loading}
                  />
                  <HourlyForecast 
                    hourlyData={hourlyForecast}
                    loading={loading}
                  />
                </div>

                {/* Right Column */}
                <div className="lg:col-span-1">
                  <SevenDayForecast 
                    dailyData={dailyForecast}
                    loading={loading}
                  />
                </div>
              </div>

              <WeatherDetails 
                weatherData={currentWeather}
                loading={loading}
              />

              <VietnamWeatherMap 
                onLocationSelect={handleMapLocationSelect}
                currentWeather={currentWeather}
              />
            </div>
          )}

          {/* Empty State */}
          {!loading && !currentWeather && !error && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="material-symbols-outlined text-6xl text-white/70 mb-4 drop-shadow-lg">
                search
              </span>
              <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                Tìm kiếm thời tiết
              </h2>
              <p className="text-white/80 max-w-md drop-shadow-lg">
                Nhập tên thành phố vào ô tìm kiếm phía trên để xem thông tin thời tiết chi tiết.
              </p>
            </div>
          )}
        </main>

        <AppFooter />
      </div>
    </div>
  );
}

export default App;