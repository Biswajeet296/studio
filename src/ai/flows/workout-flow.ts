
'use server';
/**
 * @fileOverview A workout generation AI agent.
 *
 * - generateWorkout - A function that handles the workout generation process.
 * - GenerateWorkoutInput - The input type for the generateWorkout function.
 * - GenerateWorkoutOutput - The return type for the generateWorkout function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateWorkoutInputSchema = z.object({
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The current fitness level of the user.'),
  goal: z
    .enum(['strength', 'hypertrophy', 'endurance', 'fat-loss'])
    .describe('The primary fitness goal of the user.'),
  duration: z
    .enum(['15', '30', '45', '60'])
    .describe('The desired duration of the workout in minutes.'),
  gender: z.enum(['boy', 'girl']).describe("The user's gender."),
  equipment: z
    .array(z.enum(['bodyweight', 'dumbbells', 'resistance-bands', 'kettlebells']))
    .describe('The equipment the user has available for the workout.'),
});
export type GenerateWorkoutInput = z.infer<typeof GenerateWorkoutInputSchema>;

const ExerciseSchema = z.object({
    name: z.string().describe('The name of the exercise.'),
    sets: z.number().describe('The number of sets to perform.'),
    reps: z.string().describe('The number of repetitions per set (e.g., "8-12").'),
    rest: z.string().describe('The rest time between sets in seconds (e.g., "60s").'),
});

const GenerateWorkoutOutputSchema = z.object({
  workoutTitle: z.string().describe("A catchy and descriptive title for the generated workout plan."),
  description: z.string().describe("A brief, motivating description of the workout plan and its focus."),
  warmup: z.array(z.string()).describe('A list of warm-up exercises.'),
  exercises: z.array(ExerciseSchema).describe('A list of main exercises for the workout.'),
  cooldown: z.array(z.string()).describe('A list of cool-down exercises.'),
});
export type GenerateWorkoutOutput = z.infer<typeof GenerateWorkoutOutputSchema>;


export async function generateWorkout(
  input: GenerateWorkoutInput
): Promise<GenerateWorkoutOutput> {
  return generateWorkoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWorkoutPrompt',
  input: { schema: GenerateWorkoutInputSchema },
  output: { schema: GenerateWorkoutOutputSchema },
  prompt: `You are an expert personal trainer. Generate a personalized workout plan based on the user's fitness level, goal, available time, gender, and equipment.

The user's details are:
- Fitness Level: {{{fitnessLevel}}}
- Goal: {{{goal}}}
- Desired Duration: {{{duration}}} minutes
- Gender: {{{gender}}}
- Available Equipment: {{#each equipment}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Create a complete workout plan including a warm-up, a list of main exercises with sets, reps, and rest times, and a cool-down. The total workout time should be approximately {{{duration}}} minutes. Make the plan creative and effective, tailored to the user's gender and using only the available equipment. If 'bodyweight' is the only equipment, provide a bodyweight-only routine.`,
});

const generateWorkoutFlow = ai.defineFlow(
  {
    name: 'generateWorkoutFlow',
    inputSchema: GenerateWorkoutInputSchema,
    outputSchema: GenerateWorkoutOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
