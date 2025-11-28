// src/data/forecastData.js

/**
 * Dữ liệu giả lập cho Dự báo hàng giờ
 */
export const hourlyData = [
  { time: "3 PM", icon: "partly_cloudy_day", temp: "24°C" },
  { time: "4 PM", icon: "partly_cloudy_day", temp: "23°C" },
  { time: "5 PM", icon: "wb_cloudy", temp: "22°C" },
  { time: "6 PM", icon: "wb_cloudy", temp: "21°C" },
  { time: "7 PM", icon: "clear_night", temp: "20°C" },
  { time: "8 PM", icon: "clear_night", temp: "19°C" },
];

/**
 * Dữ liệu giả lập cho Dự báo 7 ngày
 */
export const sevenDayData = [
  { day: "Monday", icon: "partly_cloudy_day", temp: "26° / 18°" },
  { day: "Tuesday", icon: "rainy", temp: "22° / 15°" },
  { day: "Wednesday", icon: "sunny", temp: "28° / 20°" },
  { day: "Thursday", icon: "thunderstorm", temp: "20° / 14°" },
  { day: "Friday", icon: "sunny", temp: "29° / 21°" },
];

/**
 * Dữ liệu giả lập chi tiết thời tiết
 */
export const detailData = [
  {
    label: "Wind",
    icon: "air",
    value: "12",
    unit: "km/h",
    spanClass: "col-span-1",
  },
  {
    label: "Humidity",
    icon: "humidity_percentage",
    value: "68",
    unit: "%",
    spanClass: "col-span-1",
  },
  {
    label: "Visibility",
    icon: "visibility",
    value: "10",
    unit: "km",
    spanClass: "col-span-1",
  },
  {
    label: "Pressure",
    icon: "compress",
    value: "1012",
    unit: "hPa",
    spanClass: "col-span-1",
  },
  {
    label: "UV Index",
    icon: "wb_sunny",
    value: "5",
    unit: "of 11",
    spanClass: "col-span-1",
  },
  {
    label: "Dew Point",
    icon: "thermostat",
    value: "17",
    unit: "°C",
    spanClass: "col-span-1",
  },
];

/**
 * Danh sách URL ảnh nền ngẫu nhiên theo chủ đề thời tiết
 * LƯU Ý: Nếu ảnh không hiện, bạn cần thay thế bằng URL hợp lệ hoặc ảnh cục bộ.
 */
export const backgroundImages = [
  "https://images.pexels.com/photos/2868224/pexels-photo-2868224.jpeg?_gl=1*1q11tm1*_ga*MTgzNTczNTI3My4xNjgyMDk1MzUy*_ga_8JE65Q40S6*czE3NjQzMjMxMDgkbzgkZzEkdDE3NjQzMjQ0MjUkajQ4JGwwJGgw",
  "https://images.pexels.com/photos/50677/rain-after-the-rain-a-drop-of-drop-of-rain-50677.jpeg?_gl=1*ptok8b*_ga*MTgzNTczNTI3My4xNjgyMDk1MzUy*_ga_8JE65Q40S6*czE3NjQzMjMxMDgkbzgkZzEkdDE3NjQzMjQxNjEkajYkbDAkaDA.",
  "https://images.pexels.com/photos/34909060/pexels-photo-34909060.jpeg?_gl=1*1csiqir*_ga*MTgzNTczNTI3My4xNjgyMDk1MzUy*_ga_8JE65Q40S6*czE3NjQzMjMxMDgkbzgkZzEkdDE3NjQzMjQyNTQkajE2JGwwJGgw",
];

/**
 * Hàm chọn ngẫu nhiên một ảnh nền
 */
export const getRandomBackgroundImage = () => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};
