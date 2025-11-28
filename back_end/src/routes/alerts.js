// backend/src/routes/alerts.js
import express from "express";
import { alertController } from "../controllers/alertController.js";

const router = express.Router();

// Lấy alerts cho thành phố
router.get("/city/:city", alertController.getCityAlerts);

// Subscribe alerts (WebSocket)
router.post("/subscribe", alertController.subscribeToAlerts);

export default router;
