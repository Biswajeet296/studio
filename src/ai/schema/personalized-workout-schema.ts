
import { z } from 'zod';

export const PersonalizedWorkoutInputSchema = z.object({
  goal: z.enum([
    "build_muscle",
    "lose_weight",
    "improve_endurance",
    "increase_flexibility",
  ]),
  experience: z.enum(["beginner", "intermediate", "advanced"]),
  workoutsPerWeek: z.number().min(1).max(7),
  diet: z.enum([
    "balanced",
    "low_carb",
    "low_fat",
    "high_protein",
    "vegetarian",
    "vegan",
  ]),
  notes: z.string().optional(),
});

export type PersonalizedWorkoutInput = z.infer<typeof PersonalizedWorkoutInputSchema>;

export const PersonalizedWorkoutOutputSchema = z.object({
  workoutPlan: z.string().describe("The personalized workout plan as an HTML string."),
  dietSuggestions: z.string().describe("The personalized diet suggestions as an HTML string."),
});

export type PersonalizedWorkoutOutput = z.infer<typeof PersonalizedWorkoutOutputSchema>;
