// import mongoose from "mongoose";

// const petSchema = new mongoose.Schema(
//   {
//     owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//     name: String,
//     type: String,
//     breed: String,
//     age: Number,
//     weight: Number,
//     image: String
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Pet", petSchema);

import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: String,
    type: {
      type: String,
      enum: ["Dog", "Cat", "Bird","Cow", "Horse", "Rabbit", "Other"],
      required: true,
    },
    breed: String,
    age: Number,
    weight: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Pet", petSchema);