// import Pet from "../models/Pet.model.js";
// import Consultation from "../models/consultation.model.js";
// import { analyzePetWithAI } from "../services/gemini.service.js";

// /**
//  * Create a new consultation with pet info + image
//  */
// export const createConsultation = async (req, res) => {
//   try {
//     if (!req.body) return res.status(400).json({ success: false, message: "Request body is missing" });
//     if (!req.file) return res.status(400).json({ success: false, message: "Pet image is required" });

//     const { name, type, breed, age, weight, symptoms } = req.body;
//     if (!name || !type || !symptoms) return res.status(400).json({ success: false, message: "Required fields missing" });

//     // Optional: convert age/weight to numbers if you send "2yrs" or "10kg"
//     const numericAge = parseInt(age.replace(/\D/g, ""), 10);
//     const numericWeight = parseInt(weight.replace(/\D/g, ""), 10);

//     const pet = await Pet.create({ name, type, breed, age: numericAge, weight: numericWeight });

//     console.log("Uploaded File Path:", req.file.path);

//     const aiResponse = await analyzePetWithAI(
//       { name, type, breed, age: numericAge, weight: numericWeight },
//       symptoms,
//       req.file.path
//     );

//     if (aiResponse.error) return res.status(500).json({ success: false, message: "AI Error", error: aiResponse.error });

//     const consultation = await Consultation.create({
//       pet: pet._id,
//       symptoms,
//       image: req.file.path,
//       ...aiResponse,
//     });

//     res.status(201).json({ success: true, consultation });

//   } catch (error) {
//     console.error("Consultation Controller Error:", error);
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };



import Pet from "../models/Pet.model.js";
import Consultation from "../models/consultation.model.js";
import { getPetDietAdvice } from "../services/gemini.service.js";

/**
 * Create a new consultation
 */
export const createConsultation = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ success: false, message: "Request body is missing" });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Pet image is required" });
    }

    const { name, type, breed, age, weight, symptoms } = req.body;
    if (!name || !type || !symptoms) {
      return res.status(400).json({ success: false, message: "Required fields missing" });
    }

    // Convert age & weight to numbers
    const numericAge = age ? parseInt(age.replace(/\D/g, ""), 10) : null;
    const numericWeight = weight ? parseInt(weight.replace(/\D/g, ""), 10) : null;

    // Create Pet in DB
    const pet = await Pet.create({
      name,
      type,
      breed,
      age: numericAge,
      weight: numericWeight,
    });

    console.log("Uploaded File Path:", req.file.path);

    // Get AI diet advice
    const aiAdvice = await getPetDietAdvice(
      { name, type, breed, age: numericAge, weight: numericWeight },
      symptoms,
      req.file.path
    );

    if (aiAdvice.error) {
      return res.status(500).json({ success: false, message: aiAdvice.error });
    }

    // Save Consultation in DB
    const consultation = await Consultation.create({
      pet: pet._id,
      symptoms,
      image: req.file.path,
      ...aiAdvice,
    });

    res.status(201).json({ success: true, consultation });

  } catch (error) {
    console.error("Consultation Controller Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};



export const getConsultationHistory = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const consultations = await Consultation.find({
      createdAt: { $gte: sevenDaysAgo },
    })
      .populate("pet")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, consultations });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


export const deleteConsultation = async (req, res) => {
  try {
    const { id } = req.params;

    await Consultation.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Consultation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

