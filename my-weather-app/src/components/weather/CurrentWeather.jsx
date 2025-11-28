import React from 'react';

const CurrentWeather = ({ weatherData, loading }) => {
  if (loading || !weatherData) {
    return (
      <div className="rounded-2xl bg-white/80 dark:bg-background-dark/80 p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] animate-pulse backdrop-blur-sm">
        <div className="h-6 bg-gray-300 rounded w-1/2 mb-2"></div>
        <div className="h-8 bg-gray-300 rounded w-1/3 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Thời Tiết Hiện Tại</h2>
      <div className="rounded-2xl bg-white/80 dark:bg-background-dark/80 p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] backdrop-blur-sm">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-[#616f89] dark:text-white/60 text-sm font-normal">{weatherData.city}, {weatherData.date}</p>
            <p className="text-[#111318] dark:text-white text-lg font-bold">Cảm giác như {weatherData.feelsLike}°C</p>
            <p className="text-[#616f89] dark:text-white/60 text-sm font-normal">{weatherData.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-7xl text-primary">{weatherData.icon}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;