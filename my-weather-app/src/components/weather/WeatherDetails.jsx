import React from 'react';

const WeatherDetails = ({ weatherData, loading }) => {
  if (loading || !weatherData) {
    return (
      <div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Chi Tiết Thời Tiết</h2>
        <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex flex-col gap-4 rounded-2xl bg-white/80 dark:bg-background-dark/80 p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] animate-pulse backdrop-blur-sm">
              <div className="h-6 bg-gray-300 rounded w-3/4"></div>
              <div className="h-8 bg-gray-300 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const details = [
    {
      icon: 'air',
      label: 'Gió',
      value: `${weatherData.windSpeed} km/h`
    },
    {
      icon: 'humidity_percentage',
      label: 'Độ ẩm',
      value: `${weatherData.humidity}%`
    },
    {
      icon: 'visibility',
      label: 'Tầm nhìn',
      value: `${weatherData.visibility} km`
    },
    {
      icon: 'compress',
      label: 'Áp suất',
      value: `${weatherData.pressure} hPa`
    },
    {
      icon: 'wb_sunny',
      label: 'Chỉ số UV',
      value: '5 of 11'
    },
    {
      icon: 'thermostat',
      label: 'Điểm Sương',
      value: `${Math.round(weatherData.temperature - 5)}°C`
    },
    {
      icon: 'schedule',
      label: 'Mặt Trời Mọc & Lặn',
      value: `${weatherData.sunrise} / ${weatherData.sunset}`,
      isDouble: true
    }
  ];

  return (
    <div>
      <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Chi Tiết Thời Tiết</h2>
      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {details.map((detail, index) => (
          detail.isDouble ? (
            <div key={index} className="flex flex-col gap-4 rounded-2xl bg-white/80 dark:bg-background-dark/80 p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] col-span-1 sm:col-span-2 md:col-span-1 lg:col-span-2 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary/80">schedule</span>
                <p className="text-[#616f89] dark:text-white/60 font-medium">Mặt Trời Mọc & Lặn</p>
              </div>
              <div className="flex items-center justify-around gap-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-3xl text-amber-500">light_mode</span>
                  <div>
                    <p className="text-sm text-[#616f89] dark:text-white/60">Mặt Trời Mọc</p>
                    <p className="text-lg font-bold text-[#111318] dark:text-white">{weatherData.sunrise}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-3xl text-indigo-400">dark_mode</span>
                  <div>
                    <p className="text-sm text-[#616f89] dark:text-white/60">Mặt Trời Lặn</p>
                    <p className="text-lg font-bold text-[#111318] dark:text-white">{weatherData.sunset}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div key={index} className="flex flex-col gap-4 rounded-2xl bg-white/80 dark:bg-background-dark/80 p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary/80">{detail.icon}</span>
                <p className="text-[#616f89] dark:text-white/60 font-medium">{detail.label}</p>
              </div>
              <p className="text-3xl font-bold text-[#111318] dark:text-white">{detail.value.split(' ')[0]} <span className="text-base font-normal">{detail.value.split(' ').slice(1).join(' ')}</span></p>
            </div>
          )
        ))}
      </div>
    </div>
  );
};

export default WeatherDetails;