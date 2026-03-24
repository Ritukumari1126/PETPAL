// import mongoose from "mongoose";

// const healthReportSchema = new mongoose.Schema(
//   {
//     pet: { type: mongoose.Schema.Types.ObjectId, ref: "Pet", required: true },
//     date: { type: Date, default: Date.now },
//     weight: { type: Number, required: true },
//     mood: { type: Number, required: true },       // 1-5
//     appetite: { type: Number, required: true },   // 1-5
//     activity: { type: Number, required: true },   // 1-5
//     condition: {
//       type: String,
//       enum: ["Good", "Moderate", "Bad"],
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("HealthReport", healthReportSchema);


import mongoose from "mongoose";

const healthReportSchema = new mongoose.Schema(
  {
    pet: { type: mongoose.Schema.Types.ObjectId, ref: "Pet", required: true },
    date: { type: Date, default: Date.now },
    weight: { type: Number, required: true },
    mood: { type: Number, required: true, min: 1, max: 5 },       // 1-5
    appetite: { type: Number, required: true, min: 1, max: 5 },   // 1-5
    activity: { type: Number, required: true, min: 1, max: 5 },   // 1-5
    condition: {
      type: String,
      enum: ["Good", "Moderate", "Bad"],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("HealthReport", healthReportSchema);