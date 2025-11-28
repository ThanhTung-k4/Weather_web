// backend/src/routes/history.js
import express from "express";
import { historyController } from "../controllers/historyController.js";

const router = express.Router();

// Lấy lịch sử tìm kiếm
router.get("/searches", historyController.getSearchHistory);

// Lấy dữ liệu biểu đồ
router.get("/charts", historyController.getChartData);

// Xóa lịch sử
router.delete("/searches/:id", historyController.deleteSearchHistory);

export default router;
