// back_end/src/models/SearchHistory.js
import { DataTypes } from "sequelize";
import { sequelize } from "../utils/database.js";

export const SearchHistory = sequelize.define(
  "SearchHistory",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    query: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lat: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    lon: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    temperature: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_ip: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    search_count: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
  },
  {
    tableName: "search_history",
    timestamps: true,
  }
);
