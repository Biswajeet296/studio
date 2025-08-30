
'use server';
/**
 * @fileOverview An AI-powered personal trainer to generate workout plans.
 *
 * - generateWorkoutPlan - A function that creates a 7-day workout plan based on user inputs.
 * - AITrainerInput - The input type for the generateWorkoutPlan function.
 * - AITrainerOutput - The return type for the generateWorkoutPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AITrainerInputSchema = z.object({
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.string().describe('The user\'s primary fitness goals (e.g., build muscle, lose weight, improve endurance).'),
  duration: z.number().describe('The desired duration of each workout session in minutes.'),
  equipment: z.array(z.string()).describe('A list of available equipment for the workout.'),
});
export type AITrainerInput = z.infer<typeof AITrainerInputSchema>;

const AITrainerOutputSchema = z.object({
  workoutPlan: z.array(z.object({
    day: z.string().describe('The day of the week and the focus of the workout (e.g., "Day 1: Full Body Strength").'),
    exercises: z.array(z.object({
        name: z.string().describe('Name of the exercise.'),
        sets: z.number().describe('Number of sets.'),
        reps: z.string().describe('Number of repetitions (can be a range, e.g., "8-12").'),
        rest: z.string().describe('Rest time between sets in seconds (e.g., "60 seconds").'),
    })),
  })).describe('A 7-day workout plan tailored to the user.'),
  tips: z.string().describe('General fitness and nutrition tips to help the user achieve their goals.'),
});
export type AITrainerOutput = z.infer<typeof AITrainerOutputSchema>;

export async function generateWorkoutPlan(input: AITrainerInput): Promise<AITrainerOutput> {
  return aiTrainerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTrainerPrompt',
  input: { schema: AITrainerInputSchema },
  output: { schema: AITrainerOutputSchema },
  prompt: `You are an expert personal trainer. Create a comprehensive 7-day workout plan based on the user's details.

User Details:
- Fitness Level: {{{fitnessLevel}}}
- Goals: {{{goals}}}
- Desired Workout Duration: {{{duration}}} minutes
- Available Equipment: {{#each equipment}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Instructions:
1.  Create a structured 7-day plan. Include rest days where appropriate.
2.  For each workout day, provide a list of exercises with the name, number of sets, a rep range (e.g., "8-12"), and rest time between sets.
3.  The exercises should be possible with the user's available equipment.
4.  Include a 'tips' section with actionable advice on nutrition, hydration, or warm-ups/cool-downs to support the user's goals.
5.  Ensure the workout for each day can be reasonably completed within the specified duration.
`,
});

const aiTrainerFlow = ai.defineFlow(
  {
    name: 'aiTrainerFlow',
    inputSchema: AITrainerInputSchema,
    outputSchema: AITrainerOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
