// back_end/src/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";
import { sequelize } from "./utils/database.js";

// Import routes
import weatherRoutes from "./routes/weather.js";
import historyRoutes from "./routes/history.js";
import alertRoutes from "./routes/alerts.js";

// Import models để sync database
import "./models/SearchHistory.js";
import "./models/WeatherAlert.js";

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/api/weather", weatherRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/alerts", alertRoutes);

// Health check endpoint
app.get("/api/health", async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({
      success: true,
      message: "Vietnam Weather API is running!",
      database: "connected",
      timestamp: new Date().toISOString(),
      features: [
        "weather_data",
        "caching",
        "search_history",
        "realtime_alerts",
        "charts_analytics",
      ],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed",
      error: error.message,
    });
  }
});

// API Documentation endpoint
app.get("/api/docs", (req, res) => {
  res.json({
    message: "Weather API Documentation",
    endpoints: {
      weather: {
        "GET /api/weather/current/coords?lat={lat}&lon={lon}":
          "Get weather by coordinates",
        "GET /api/weather/current/city/{city}": "Get weather by city name",
        "GET /api/weather/forecast/daily?lat={lat}&lon={lon}":
          "Get 7-day forecast",
        "GET /api/weather/forecast/hourly?lat={lat}&lon={lon}":
          "Get hourly forecast",
        "GET /api/weather/search/{query}": "Search Vietnamese cities",
        "GET /api/weather/cities/major": "Get major Vietnamese cities",
      },
      history: {
        "GET /api/history/searches": "Get search history",
        "GET /api/history/charts": "Get chart data",
        "GET /api/history/stats": "Get statistics",
      },
      alerts: {
        "GET /api/alerts/city/{city}": "Get alerts for city",
        "POST /api/alerts/subscribe": "Subscribe to alerts",
      },
    },
  });
});

// WebSocket for realtime alerts
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("subscribe_alerts", (data) => {
    socket.join(data.city);
    console.log(`User ${socket.id} subscribed to ${data.city} alerts`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Server Error:", error);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: error.message,
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
    path: req.originalUrl,
  });
});

// Khởi tạo database và start server
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log("✅ Database connection established successfully.");

    // Sync database models
    await sequelize.sync({ force: false });
    console.log("✅ Database synchronized");

    // Start server
    server.listen(PORT, () => {
      console.log(`🌤️ Vietnam Weather Backend running on port ${PORT}`);
      console.log(`📍 API: http://localhost:${PORT}/api`);
      console.log(`📚 Docs: http://localhost:${PORT}/api/docs`);
      console.log(`❤️ Health: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
    process.exit(1);
  }
};

// Start the server
startServer();
