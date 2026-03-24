import { generateDietPlan } from "../services/ai/diet.service.js";

export const dietPlanner = async (req, res) => {
  const petData = req.body;
  const diet = await generateDietPlan(petData);
  res.json(diet);
};
