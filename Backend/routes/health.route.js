// import express from "express";
// import {
//   createHealthReport,
//   getWeeklyReports,
//   deleteReport,
// } from "../controllers/health.controller.js";

// const router = express.Router();

// /**
//  * @route POST /api/pet/health
//  * @desc Create a daily health report
//  */
// router.post("/", createHealthReport);

// /**
//  * @route GET /api/pet/health
//  * @desc Get weekly health reports for a pet
//  * @query petId
//  */
// router.get("/", getWeeklyReports);

// /**
//  * @route DELETE /api/pet/health/:id
//  * @desc Delete a report
//  */
// router.delete("/:id", deleteReport);

// export default router;

import express from "express";
import {
  createHealthReport,
  getWeeklyReports,
  deleteReport,
} from "../controllers/health.controller.js";

const router = express.Router();

// POST /api/pet/health - create daily report
router.post("/", createHealthReport);

// GET /api/pet/health?petId=xxxx - get last 7 days
router.get("/", getWeeklyReports);

// DELETE /api/pet/health/:id - delete report
router.delete("/:id", deleteReport);

export default router;