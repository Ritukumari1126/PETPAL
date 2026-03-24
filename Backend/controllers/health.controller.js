// import HealthReport from "../models/HealthReport.model.js";

// /**
//  * Create a daily health report
//  */
// export const createHealthReport = async (req, res) => {
//   try {
//     const { petId, weight, mood, appetite, activity } = req.body;

//     if (!petId || !weight || !mood || !appetite || !activity) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     const condition =
//       mood >= 4 && appetite >= 4 && activity >= 4
//         ? "Good"
//         : mood >= 3 || appetite >= 3 || activity >= 3
//         ? "Moderate"
//         : "Bad";

//     const report = await HealthReport.create({
//       pet: petId,
//       weight,
//       mood,
//       appetite,
//       activity,
//       condition,
//     });

//     res.status(201).json({ success: true, report });
//   } catch (error) {
//     console.error("HealthReport Creation Error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * Get weekly health reports for a pet
//  */
// export const getWeeklyReports = async (req, res) => {
//   try {
//     const { petId } = req.query;
//     if (!petId) {
//       return res.status(400).json({ success: false, message: "Pet ID is required" });
//     }

//     const oneWeekAgo = new Date();
//     oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

//     const reports = await HealthReport.find({
//       pet: petId,
//       date: { $gte: oneWeekAgo },
//     }).sort({ date: 1 });

//     res.status(200).json({ success: true, reports });
//   } catch (error) {
//     console.error("Get Weekly Reports Error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

// /**
//  * Delete a report
//  */
// export const deleteReport = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const deleted = await HealthReport.findByIdAndDelete(id);

//     if (!deleted) {
//       return res.status(404).json({ success: false, message: "Report not found" });
//     }

//     res.status(200).json({ success: true, message: "Report deleted" });
//   } catch (error) {
//     console.error("Delete Report Error:", error);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// };

import mongoose from "mongoose";
import HealthReport from "../models/HealthReport.model.js";

/**
 * Create a daily health report
 */
export const createHealthReport = async (req, res) => {
  try {
    const { petId, weight, mood, appetite, activity } = req.body;

    if (!petId || !weight || !mood || !appetite || !activity) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(petId)) {
      return res.status(400).json({ success: false, message: "Invalid Pet ID" });
    }

    // Calculate condition
    let condition = "Bad";
    const avg = (mood + appetite + activity) / 3;
    if (avg >= 4) condition = "Good";
    else if (avg >= 3) condition = "Moderate";

    const report = await HealthReport.create({
      pet: petId,
      weight,
      mood,
      appetite,
      activity,
      condition,
    });

    res.status(201).json({ success: true, report });
  } catch (error) {
    console.error("HealthReport Creation Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Get weekly health reports for a pet
 */
export const getWeeklyReports = async (req, res) => {
  try {
    const { petId } = req.query;

    if (!petId) {
      return res.status(400).json({ success: false, message: "Pet ID is required" });
    }

    if (!mongoose.Types.ObjectId.isValid(petId)) {
      return res.status(400).json({ success: false, message: "Invalid Pet ID" });
    }

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const reports = await HealthReport.find({
      pet: petId,
      date: { $gte: oneWeekAgo },
    }).sort({ date: 1 });

    res.status(200).json({ success: true, reports });
  } catch (error) {
    console.error("Get Weekly Reports Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * Delete a report
 */
export const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid Report ID" });
    }

    const deleted = await HealthReport.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Report not found" });
    }

    res.status(200).json({ success: true, message: "Report deleted" });
  } catch (error) {
    console.error("Delete Report Error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};