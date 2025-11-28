// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#135bec",
        "background-light": "#f6f6f8",
        "background-dark": "#101622",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        "2xl": "2rem",
        full: "9999px",
      },

      // Định nghĩa Keyframes cho hiệu ứng động
      keyframes: {
        slideInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" }, // Bắt đầu từ dưới 30px và trong suốt
          "100%": { opacity: "1", transform: "translateY(0)" }, // Kết thúc ở vị trí gốc và hiển thị
        },
        cloudPan: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        cloudPan2: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },

      // Áp dụng Keyframes thành các lớp animation
      animation: {
        "slide-up-fade":
          "slideInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
        cloudPan: "cloudPan 45s linear infinite",
        cloudPan2: "cloudPan2 60s linear infinite",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
};
