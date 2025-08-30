import { z } from 'zod';

export const PersonalizedWorkoutInputSchema = z.object({
  fitnessGoal: z.string().describe("The user's primary fitness goal (e.g., build muscle, lose weight)."),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]).describe("The user's fitness experience level."),
  weeklyFrequency: z.number().describe("How many times per week the user wants to work out."),
  dietaryPreference: z.string().describe("The user's dietary needs or preferences (e.g., balanced, vegan)."),
  notes: z.string().optional().describe("Any additional notes from the user, like injuries or preferences."),
  gender: z.string().describe("The gender of the user to help with personalization."),
});
export type PersonalizedWorkoutInput = z.infer<typeof PersonalizedWorkoutInputSchema>;


export const PersonalizedWorkoutOutputSchema = z.object({
    workout: z.string().describe("A detailed workout plan in Markdown format. It should include specific exercises, sets, reps, and rest times for each day."),
    diet: z.string().describe("A meal suggestion plan in Markdown format, aligned with the user's dietary preferences and fitness goals. It should provide ideas for breakfast, lunch, and dinner."),
});
export type PersonalizedWorkoutOutput = z.infer<typeof PersonalizedWorkoutOutputSchema>;
