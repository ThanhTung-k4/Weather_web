import React from 'react';

const SevenDayForecast = ({ dailyData, loading }) => {
  // Hàm để lấy tên thứ trong tuần
  const getDayName = (index) => {
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const today = new Date().getDay();
    return days[(today + index) % 7];
  };

  // Hàm lấy icon tương ứng với điều kiện thời tiết
  const getWeatherIcon = (condition) => {
    const iconMap = {
      'clear': 'wb_sunny',
      'clouds': 'cloud',
      'rain': 'rainy',
      'snow': 'ac_unit',
      'thunderstorm': 'thunderstorm',
      'drizzle': 'grain',
      'mist': 'foggy',
      'default': 'wb_sunny'
    };

    const lowerCondition = condition?.toLowerCase() || '';
    
    if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
      return iconMap.clear;
    } else if (lowerCondition.includes('cloud')) {
      return iconMap.clouds;
    } else if (lowerCondition.includes('rain')) {
      return iconMap.rain;
    } else if (lowerCondition.includes('snow')) {
      return iconMap.snow;
    } else if (lowerCondition.includes('thunder')) {
      return iconMap.thunderstorm;
    } else if (lowerCondition.includes('drizzle')) {
      return iconMap.drizzle;
    } else if (lowerCondition.includes('mist') || lowerCondition.includes('fog')) {
      return iconMap.mist;
    }
    
    return iconMap.default;
  };

  if (loading || !dailyData || dailyData.length === 0) {
    return (
      <>
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Dự Báo 7 Ngày</h2>
        <div className="flex flex-col gap-2 p-4">
          {[...Array(7)].map((_, index) => (
            <div key={index} className="flex items-center justify-between rounded-xl p-3 bg-white/80 dark:bg-background-dark/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.15)] animate-pulse backdrop-blur-sm">
              <div className="flex items-center gap-3 w-1/3">
                <div className="h-4 bg-gray-300 rounded w-16"></div>
              </div>
              <div className="h-6 w-6 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-20"></div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5 drop-shadow-lg">Dự Báo 7 Ngày</h2>
      <div className="flex flex-col gap-2 p-4">
        {dailyData.slice(0, 7).map((day, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between rounded-xl p-3 bg-white/80 dark:bg-background-dark/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.15)] backdrop-blur-sm"
          >
            <div className="flex items-center gap-3 w-1/3">
              <p className="font-medium text-[#111318] dark:text-white min-w-[80px]">
                {getDayName(index)}
              </p>
              {index === 0 && (
                <span className="text-xs bg-primary/20 text-primary dark:bg-primary/30 px-2 py-1 rounded-full">
                  Hôm nay
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-xl">
                {getWeatherIcon(day.condition || day.description)}
              </span>
            </div>
            
            <p className="w-1/3 text-right font-medium text-[#111318] dark:text-white">
              {/* Kiểm tra cấu trúc dữ liệu từ API */}
              {day.max_temp !== undefined ? `${Math.round(day.max_temp)}°` : 
               day.maxTemp !== undefined ? `${Math.round(day.maxTemp)}°` : '--'} / 
              {day.min_temp !== undefined ? `${Math.round(day.min_temp)}°` : 
               day.minTemp !== undefined ? `${Math.round(day.minTemp)}°` : '--'}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default SevenDayForecast;