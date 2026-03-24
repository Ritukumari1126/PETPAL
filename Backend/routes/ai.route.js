import express from "express";
import { dietPlanner } from "../controllers/ai.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/diet", protect, dietPlanner);

export default router;
