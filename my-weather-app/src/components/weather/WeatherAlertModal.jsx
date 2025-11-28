// components/WeatherAlertModal.jsx
import React, { useEffect } from 'react';

const WeatherAlertModal = ({ alerts, currentCity, onClose }) => {
  useEffect(() => {
    // Tự động đóng sau 10 giây nếu có cảnh báo
    if (alerts && alerts.length > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [alerts, onClose]);

  if (!alerts || alerts.length === 0) return null;

  const getAlertColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'extreme':
      case 'severe':
        return 'bg-red-500 border-red-600';
      case 'moderate':
        return 'bg-orange-500 border-orange-600';
      case 'minor':
      default:
        return 'bg-yellow-500 border-yellow-600';
    }
  };

  const getAlertIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'storm':
      case 'thunderstorm':
        return 'thunderstorm';
      case 'rain':
      case 'heavy rain':
        return 'rainy';
      case 'heat':
        return 'thermostat';
      case 'wind':
        return 'air';
      case 'flood':
        return 'water_damage';
      default:
        return 'warning';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              ⚠️ Cảnh Báo Thời Tiết
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`rounded-xl border-2 ${getAlertColor(alert.severity)} text-white p-4`}
              >
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-2xl">
                    {getAlertIcon(alert.type)}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-lg">{alert.type}</h3>
                      <span className="px-2 py-1 bg-white/20 rounded-full text-sm font-medium">
                        {alert.severity}
                      </span>
                    </div>
                    
                    <p className="mb-3 text-sm opacity-90">{alert.description}</p>
                    
                    <div className="space-y-2 text-sm opacity-80">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        <span>Bắt đầu: {alert.startTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">timer_off</span>
                        <span>Kết thúc: {alert.endTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        <span>{currentCity}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-primary hover:bg-primary-dark text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Đã Hiểu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherAlertModal;