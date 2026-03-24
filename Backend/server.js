import express from "express";
import { config } from "dotenv";
config({ path: "./config/config.env" });
//import cookieParser from "cookie-parser";
import cors from "cors";
import connectWithDB from "./utils/dbConnection.js";
import petRoutes from "./routes/pet.route.js";
import healthRoutes from "./routes/health.route.js";
import Consultation from "./models/consultation.model.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// app.listen(process.env.PORT, () => {
//   console.log(`Server started on port ${process.env.PORT}!!!`);
// });

const PORT = process.env.PORT || 3000;

app.use("/api/pet", petRoutes);

app.get("/api/pet/history", async (req, res) => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const history = await Consultation.find({
      createdAt: { $gte: oneWeekAgo },
    }).sort({ createdAt: -1 });

    return res.json({
      success: true,
      history: history || [],
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      history: [],
    });
  }
});


app.use("/api/pet/health", healthRoutes);

connectWithDB().then(() => {
  app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
  });
});