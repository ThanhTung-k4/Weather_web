import React from 'react';

const HourlyForecast = ({ hourlyData, loading }) => {
  if (loading || !hourlyData || hourlyData.length === 0) {
    return (
      <div>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Dự Báo Theo Giờ</h2>
        <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-stretch p-4 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-3 rounded-xl bg-white/80 dark:bg-background-dark/80 p-4 min-w-28 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] animate-pulse backdrop-blur-sm">
                <div className="h-4 bg-gray-300 rounded w-12"></div>
                <div className="h-10 bg-gray-300 rounded w-10"></div>
                <div className="h-6 bg-gray-300 rounded w-12"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Dự Báo Hàng Giờ</h2>
      <div className="flex overflow-x-auto [-ms-scrollbar-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-stretch p-4 gap-4">
          {hourlyData.slice(0, 6).map((hour, index) => (
            <div key={index} className="flex flex-col items-center gap-3 rounded-xl bg-white/80 dark:bg-background-dark/80 p-4 min-w-28 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] backdrop-blur-sm">
              <p className="text-[#616f89] dark:text-white/60 text-sm font-normal">{hour.time}</p>
              <span className="material-symbols-outlined text-4xl text-primary">{hour.icon}</span>
              <p className="text-[#111318] dark:text-white text-lg font-medium">{hour.temperature}°C</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HourlyForecast;