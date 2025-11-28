// back_end/src/utils/database.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Simple SQLite database configuration
export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./weather.db", // File sẽ được tạo trong thư mục back_end
  logging: process.env.NODE_ENV === "development" ? console.log : false,
});

// Test database connection
export const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connection established successfully.");
    return true;
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
    return false;
  }
};
