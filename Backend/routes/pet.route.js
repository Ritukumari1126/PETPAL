import express from "express";
import upload from "../middleware/upload.middleware.js";
import { createConsultation  ,
  getConsultationHistory,
  deleteConsultation,} from "../controllers/pet.controller.js";

const router = express.Router();

router.post(
  "/analyze",
  upload.single("image"),
  createConsultation
);



router.get("/history", getConsultationHistory);

router.delete("/history/:id", deleteConsultation);
export default router;