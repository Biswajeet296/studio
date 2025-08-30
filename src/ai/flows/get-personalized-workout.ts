
'use server';
/**
 * @fileOverview A flow for generating personalized workout and diet plans.
 *
 * - getPersonalizedWorkout - A function that handles the workout generation process.
 */

import { ai } from '@/ai/genkit';
import { PersonalizedWorkoutInputSchema, PersonalizedWorkoutOutputSchema } from '@/ai/schema/personalized-workout-schema';
import type { PersonalizedWorkoutInput, PersonalizedWorkoutOutput } from '@/ai/schema/personalized-workout-schema';
import { exercises } from '@/lib/data';

export async function getPersonalizedWorkout(
  input: PersonalizedWorkoutInput
): Promise<PersonalizedWorkoutOutput> {
  return getPersonalizedWorkoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getPersonalizedWorkoutPrompt',
  input: { schema: PersonalizedWorkoutInputSchema },
  output: { schema: PersonalizedWorkoutOutputSchema },
  prompt: `
    You are an expert fitness coach and nutritionist. Your task is to create a personalized workout and diet plan based on the user's profile and goals.

    User Profile:
    - Primary Goal: {{goal}}
    - Experience Level: {{experience}}
    - Workouts Per Week: {{workoutsPerWeek}}
    - Dietary Preference: {{diet}}
    - Additional Notes: {{notes}}

    Available Exercises (use these as a reference for the workout plan):
    {{#each exercises}}
    - Name: {{name}}, Category: {{category}}, Description: {{description}}
    {{/each}}

    Instructions:
    1.  **Workout Plan**: Create a structured workout plan for the specified number of days per week.
        - The plan should be tailored to the user's goal and experience level.
        - Use a mix of exercises from the provided list.
        - Format the output as clean HTML. Use headings (h4) for each workout day, and unordered lists (ul) for the exercises.
        - For each exercise, specify the number of sets and reps (e.g., "3 sets of 10-12 reps").
    2.  **Dietary Suggestions**: Provide general dietary advice and meal ideas that align with the user's dietary preference and fitness goal.
        - Do not provide a strict meal plan, but rather suggestions for breakfast, lunch, dinner, and snacks.
        - Format the output as clean HTML. Use headings (h4) for meal times (e.g., "Breakfast Suggestions") and unordered lists (ul) for food items.

    Make the response encouraging and motivating.
  `,
});

const getPersonalizedWorkoutFlow = ai.defineFlow(
  {
    name: 'getPersonalizedWorkoutFlow',
    inputSchema: PersonalizedWorkoutInputSchema,
    outputSchema: PersonalizedWorkoutOutputSchema,
  },
  async (input) => {
    const { output } = await prompt({ ...input, exercises });
    return output!;
  }
);
