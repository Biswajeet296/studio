
'use server';
/**
 * @fileOverview An AI-powered personal trainer that generates workout plans.
 *
 * - generateWorkoutPlan - A function that creates a personalized 7-day workout plan.
 * - AiTrainerInput - The input type for the generateWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generateWorkoutPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const AiTrainerInputSchema = z.object({
  fitnessLevel: z.enum(["beginner", "intermediate", "advanced"]).describe("The user's current fitness level."),
  goals: z.array(z.string()).describe("A list of the user's primary fitness goals (e.g., 'build muscle', 'lose weight')."),
  duration: z.number().describe("The desired duration of each workout session in minutes."),
  equipment: z.array(z.string()).describe("A list of available equipment for the user."),
  allExercises: z.array(z.string()).describe("A comprehensive list of all available exercises in the app database."),
});
export type AiTrainerInput = z.infer<typeof AiTrainerInputSchema>;

const ExerciseDetailSchema = z.object({
    name: z.string().describe("The name of the exercise. This MUST be one of the names from the provided `allExercises` list."),
    description: z.string().describe("A brief, one-sentence description of the exercise and why it's included."),
    sets: z.string().describe("The number of sets to perform for this exercise (e.g., '3-4')."),
    reps: z.string().describe("The number of repetitions per set (e.g., '8-12' or '15-20')."),
});

const DailyPlanSchema = z.object({
    dayDescription: z.string().describe("A brief description for the day's focus (e.g., 'Full Body Strength', 'Cardio & Core', 'Rest Day')."),
    restDay: z.boolean().describe("Set to true if this day is a rest day, otherwise false."),
    exercises: z.array(ExerciseDetailSchema).describe("A list of exercises for the day. This should be empty if it's a rest day."),
});

export const WorkoutPlanOutputSchema = z.object({
    description: z.string().describe("A brief, encouraging, one-paragraph overview of the generated 7-day workout plan."),
    plan: z.array(DailyPlanSchema).length(7).describe("A 7-day workout plan, with one entry per day."),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;


export async function generateWorkoutPlan(
  input: AiTrainerInput
): Promise<WorkoutPlanOutput> {
  return aiTrainerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTrainerPrompt',
  input: { schema: AiTrainerInputSchema },
  output: { schema: WorkoutPlanOutputSchema },
  prompt: `You are an expert personal trainer. Your task is to create a personalized, effective, and safe 7-day workout plan based on the user's profile and the list of available exercises.

**User Profile:**
- **Fitness Level:** {{{fitnessLevel}}}
- **Goals:** {{#each goals}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- **Desired Workout Duration:** {{{duration}}} minutes per session
- **Available Equipment:** {{#each equipment}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

**List of ALL Available Exercises:**
{{#each allExercises}}
- {{{this}}}
{{/each}}

**Instructions:**
1.  **Analyze the User Profile:** Carefully consider the user's fitness level, goals, and available equipment to create a suitable plan.
2.  **Select Exercises:** Choose exercises **ONLY** from the provided list of available exercises. Do not invent new exercises. Match exercises to the user's goals and equipment.
3.  **Structure the 7-Day Plan:**
    - Create a plan for exactly 7 days.
    - Balance workouts with adequate rest. Include 1-3 rest days, depending on the intensity and the user's fitness level. For beginners, more rest is better.
    - For workout days, create a list of 4-6 exercises.
    - The number of exercises should be reasonable for the specified `duration`.
    - Provide a clear `dayDescription` for each day (e.g., "Upper Body Strength", "Leg Day", "Active Recovery", "Rest Day").
4.  **Define Exercise Details:** For each exercise, provide:
    - `name`: The exact name from the available exercises list.
    - `description`: A short, helpful description of the exercise.
    - `sets`: A suitable range of sets (e.g., "3", "3-4").
    - `reps`: A suitable repetition range based on the user's goals (e.g., "8-12" for muscle building, "15-20" for endurance).
5.  **Provide an Overview:** Write a brief, encouraging `description` for the entire 7-day plan, summarizing what the user can expect.
6.  **Safety First:** Ensure the plan is safe and progressive. For beginners, start with fundamental, bodyweight exercises. For advanced users, you can include more complex movements.

Generate the 7-day plan now based on these instructions.`,
});

const aiTrainerFlow = ai.defineFlow(
  {
    name: 'aiTrainerFlow',
    inputSchema: AiTrainerInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
