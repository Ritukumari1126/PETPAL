import mongoose from "mongoose";

const consultationSchema = new mongoose.Schema(
  {
    pet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
    },
    symptoms: String,
    image: String, // store image path
    severity: String,
    dietSuggestion: String,
    hydrationAdvice: String,
    warning: String,
  },
  { timestamps: true }
);

export default mongoose.model("Consultation", consultationSchema);