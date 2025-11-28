// Script khởi tạo database
import { sequelize } from "./database.js";
import { SearchHistory } from "../models/SearchHistory.js";
import { WeatherAlert } from "../models/WeatherAlert.js";

const initDatabase = async () => {
  try {
    console.log("🔄 Initializing database...");

    // Sync all models
    await sequelize.sync({ force: false });
    console.log("✅ Database synchronized");

    // Thêm dữ liệu mẫu nếu cần
    const searchCount = await SearchHistory.count();
    const alertCount = await WeatherAlert.count();

    console.log(`📊 Current data:`);
    console.log(`   - Search History: ${searchCount} records`);
    console.log(`   - Weather Alerts: ${alertCount} records`);

    console.log("🎉 Database initialization completed!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Database initialization failed:", error);
    process.exit(1);
  }
};

initDatabase();
