import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Component để xử lý click trên bản đồ
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (e) => {
      const { lat, lng } = e.latlng;
      onMapClick(lat, lng);
    },
  });
  return null;
}

const VietnamWeatherMap = ({ onLocationSelect, currentWeather }) => {
  const [clickedLocation, setClickedLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [recentLocations, setRecentLocations] = useState([]);

  const center = [16.047079, 108.206230];

  // Tạo icon cho vị trí click
  const createClickLocationIcon = (isRecent = false) => {
    const backgroundColor = isRecent ? '#8b5cf6' : '#10b981'; // Tím cho vị trí cũ, xanh lá cho mới
    
    return L.divIcon({
      html: `
        <div style="
          background: ${backgroundColor}; 
          color: white; 
          padding: 10px;
          border-radius: 50%;
          border: 3px solid white;
          font-weight: bold;
          font-size: 14px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          cursor: pointer;
        ">
          ${isRecent ? '📍' : '🌤️'}
        </div>
      `,
      className: 'click-location-marker',
      iconSize: [40, 40],
      iconAnchor: [20, 20]
    });
  };

  const handleMapClick = async (lat, lng) => {
    const newLocation = { lat, lng, id: Date.now() };
    setClickedLocation(newLocation);
    
    // Thêm vào recent locations (giới hạn 5 vị trí gần nhất)
    setRecentLocations(prev => {
      const filtered = prev.filter(loc => 
        !(Math.abs(loc.lat - lat) < 0.01 && Math.abs(loc.lng - lng) < 0.01)
      );
      return [newLocation, ...filtered].slice(0, 5);
    });
    
    setIsLoading(true);
    await onLocationSelect(lat, lng);
    setIsLoading(false);
  };

  const handleRecentLocationClick = async (location) => {
    setClickedLocation(location);
    setIsLoading(true);
    await onLocationSelect(location.lat, location.lng);
    setIsLoading(false);
  };

  const clearRecentLocations = () => {
    setRecentLocations([]);
    setClickedLocation(null);
  };

  return (
    <div className="rounded-2xl bg-white/80 dark:bg-background-dark/80 backdrop-blur-sm shadow-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-white text-[22px] font-bold leading-tight tracking-[-0.015em] drop-shadow-lg">Bản Đồ Thời Tiết</h2>
        
        {/* Recent Locations */}
        {recentLocations.length > 0 && (
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <span className="text-sm text-white/80">Vị trí gần đây:</span>
            <div className="flex gap-1">
              {recentLocations.map((location, index) => (
                <button
                  key={location.id}
                  onClick={() => handleRecentLocationClick(location)}
                  className="px-2 py-1 bg-purple-500/80 hover:bg-purple-600 text-white text-xs rounded transition-colors backdrop-blur-sm"
                  title={`${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
                >
                  #{index + 1}
                </button>
              ))}
              <button
                onClick={clearRecentLocations}
                className="px-2 py-1 bg-red-500/80 hover:bg-red-600 text-white text-xs rounded transition-colors backdrop-blur-sm"
                title="Xóa tất cả"
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Bản đồ */}
      <div className="rounded-xl overflow-hidden border-2 border-gray-300 dark:border-gray-600 shadow-lg">
        <MapContainer 
          center={center} 
          zoom={6} 
          style={{ height: '500px', width: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {/* Xử lý click trên bản đồ */}
          <MapClickHandler onMapClick={handleMapClick} />
          
          {/* Marker cho vị trí click hiện tại */}
          {clickedLocation && (
            <Marker 
              position={[clickedLocation.lat, clickedLocation.lng]}
              icon={createClickLocationIcon(false)}
            >
              <Popup>
                <div className="p-3 min-w-[200px]">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">📍 Vị trí đã chọn</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Tọa độ:</span><br/>
                      {clickedLocation.lat.toFixed(4)}°N, {clickedLocation.lng.toFixed(4)}°E
                    </p>
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Trạng thái:</span><br/>
                      {isLoading ? (
                        <span className="text-blue-500">🔄 Đang tải dữ liệu thời tiết...</span>
                      ) : (
                        <span className="text-green-500">✅ Đã tải xong</span>
                      )}
                    </p>
                  </div>
                  <button 
                    className="mt-3 w-full px-4 py-2 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={() => onLocationSelect(clickedLocation.lat, clickedLocation.lng)}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Đang tải...' : 'Làm mới dữ liệu'}
                  </button>
                </div>
              </Popup>
            </Marker>
          )}
          
          {/* Marker cho các vị trí gần đây (trừ vị trí hiện tại) */}
          {recentLocations
            .filter(loc => !clickedLocation || loc.id !== clickedLocation.id)
            .map(location => (
              <Marker 
                key={location.id}
                position={[location.lat, location.lng]}
                icon={createClickLocationIcon(true)}
                eventHandlers={{
                  click: () => handleRecentLocationClick(location)
                }}
              >
                <Popup>
                  <div className="p-3 min-w-[200px]">
                    <h3 className="font-bold text-lg text-gray-800 mb-2">📌 Vị trí trước đó</h3>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Tọa độ:</span><br/>
                        {location.lat.toFixed(4)}°N, {location.lng.toFixed(4)}°E
                      </p>
                    </div>
                    <button 
                      className="mt-3 w-full px-4 py-2 bg-purple-500 text-white text-sm rounded-lg hover:bg-purple-600 transition-colors font-semibold"
                      onClick={() => handleRecentLocationClick(location)}
                    >
                      Xem thời tiết
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </div>

      {/* Hướng dẫn sử dụng */}
      <div className="mt-6 p-4 bg-blue-50/80 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-blue-500 text-lg">info</span>
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-300">Hướng dẫn sử dụng bản đồ</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700 dark:text-blue-400">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span><strong>Click anywhere:</strong> Chọn vị trí bất kỳ trên bản đồ</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span><strong>Recent locations:</strong> Vị trí đã chọn trước đó</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">zoom_in</span>
              <span><strong>Zoom:</strong> Cuộn chuột để phóng to/thu nhỏ</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">drag_pan</span>
              <span><strong>Drag:</strong> Kéo để di chuyển bản đồ</span>
            </div>
          </div>
        </div>
      </div>

      {/* Loading indicator */}
      {isLoading && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/70 text-white p-4 rounded-lg backdrop-blur-sm z-50 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            <div>
              <p className="font-semibold">Đang tải thời tiết...</p>
              <p className="text-sm text-white/80 mt-1">Vui lòng chờ trong giây lát</p>
            </div>
          </div>
        </div>
      )}

      {/* Thông tin vị trí hiện tại */}
      {clickedLocation && !isLoading && (
        <div className="mt-4 p-3 bg-green-50/80 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-green-500">location_on</span>
            <p className="text-sm text-green-800 dark:text-green-300">
              <strong>Vị trí hiện tại:</strong> {clickedLocation.lat.toFixed(4)}°N, {clickedLocation.lng.toFixed(4)}°E
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VietnamWeatherMap;