// import { GoogleGenAI } from "@google/genai";
// import fs from "fs";
// import { config } from "dotenv";
// config({ path: "./config/config.env" });

// // ✅ Ensure API key is loaded
// if (!process.env.GOOGLE_API_KEY) {
//   throw new Error("GOOGLE_API_KEY is missing. Add it to your .env file.");
// }

// // Initialize Gemini AI
// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_API_KEY,
// });

// /**
//  * Analyze pet and give diet advice
//  * @param {Object} petInfo - { name, type, breed, age, weight }
//  * @param {String} symptoms - Pet symptoms
//  * @param {String} imagePath - Path to pet image
//  * @returns {Object} JSON object with dietAdvice, hydrationAdvice, warnings, etc.
//  */
// export async function analyzePetWithAI(petInfo, symptoms, imagePath) {
//   try {
//     const base64Image = fs.readFileSync(imagePath, { encoding: "base64" });

//     const contents = [
//       {
//         inlineData: { mimeType: "image/jpeg", data: base64Image },
//       },
//       {
//         text: `Pet details: ${JSON.stringify(petInfo)}
// Symptoms: ${symptoms}
// Provide diet advice, hydration advice, and warnings for this pet in JSON format:
// {
//   "dietAdvice": "...",
//   "hydrationAdvice": "...",
//   "warnings": "..."
// }`,
//       },
//     ];

//     const response = await ai.models.generateContent({
//       model: "gemini-3-flash-preview",
//       contents,
//     });

//     // Return JSON parsed result
//     return JSON.parse(response.text);

//   } catch (err) {
//     console.error("Gemini Service Error:", err);
//     return { error: err.message };
//   }
// }

import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import { config } from "dotenv";
config({ path: "./config/config.env" });
// Ensure API key is set
if (!process.env.GOOGLE_API_KEY) {
  throw new Error("GOOGLE_API_KEY is missing. Add it to your .env file.");
}

// Initialize Gemini client
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

/**
 * Analyze pet and return diet advice as JSON
 * @param {Object} petInfo { name, type, breed, age, weight }
 * @param {String} symptoms
 * @param {String} imagePath
 * @returns {Object} { dietSuggestion, hydrationAdvice, warning }
 */
export const getPetDietAdvice = async (petInfo, symptoms, imagePath) => {
  try {
    const base64Image = fs.readFileSync(imagePath, "base64");

    const contents = [
      { inlineData: { mimeType: "image/jpeg", data: base64Image } },
      {
        text: `Analyze this pet and provide JSON diet advice based on symptoms.
Pet Info: ${JSON.stringify(petInfo)}
Symptoms: ${symptoms}
Return only valid JSON like:
{
  "dietSuggestion": "...",
  "hydrationAdvice": "...",
  "warning": "..."
}`
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
    });

    let aiText = response.text;

    // Remove markdown if present
    aiText = aiText.replace(/```json/g, "").replace(/```/g, "").trim();

    // Parse JSON safely
    const parsed = JSON.parse(aiText);

    return parsed;

  } catch (error) {
    console.error("Gemini Service Error:", error);
    return { error: error.message || "AI Service Error" };
  }
};