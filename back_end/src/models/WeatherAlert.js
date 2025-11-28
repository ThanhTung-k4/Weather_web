// back_end/src/models/WeatherAlert.js
import { DataTypes } from "sequelize";
import { sequelize } from "../utils/database.js";

export const WeatherAlert = sequelize.define(
  "WeatherAlert",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    alert_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    severity: {
      type: DataTypes.ENUM("info", "warning", "danger"),
      defaultValue: "info",
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    icon: {
      type: DataTypes.STRING,
      defaultValue: "warning",
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    start_time: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    end_time: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "weather_alerts",
    timestamps: true,
  }
);
