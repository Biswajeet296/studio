
'use server';

import { ai } from '@/ai/genkit';
import { marked } from 'marked';
import { PersonalizedWorkoutInputSchema, PersonalizedWorkoutOutputSchema, PersonalizedWorkoutInput, PersonalizedWorkoutOutput } from '@/ai/schemas/personalized-workout-schemas';


const workoutPrompt = ai.definePrompt({
    name: 'personalizedWorkoutPrompt',
    input: { schema: PersonalizedWorkoutInputSchema },
    output: { schema: PersonalizedWorkoutOutputSchema },
    prompt: `You are an expert fitness coach and nutritionist. A user with a gender of {{{gender}}} has requested a personalized workout and diet plan.

    User's Goal: {{{fitnessGoal}}}
    Experience Level: {{{experienceLevel}}}
    Workouts Per Week: {{{weeklyFrequency}}}
    Dietary Preference: {{{dietaryPreference}}}
    {{#if notes}}
    Additional Notes: {{{notes}}}
    {{/if}}

    Generate a detailed, day-by-day workout plan based on the user's weekly frequency. For each workout day, list specific exercises with sets and repetitions.

    Also, create a simple diet suggestion plan (breakfast, lunch, dinner) that aligns with their fitness goal and dietary preference.

    Present both the workout and the diet plan in well-structured Markdown format. Use headings, lists, and bold text to make it easy to read.
    `,
});

export const getPersonalizedWorkoutFlow = ai.defineFlow(
  {
    name: 'getPersonalizedWorkoutFlow',
    inputSchema: PersonalizedWorkoutInputSchema,
    outputSchema: PersonalizedWorkoutOutputSchema,
  },
  async (input) => {
    const { output } = await workoutPrompt(input);
    if (!output) {
        throw new Error('Failed to generate personalized workout plan.');
    }
    
    // Convert markdown to HTML
    const workoutHtml = marked.parse(output.workout);
    const dietHtml = marked.parse(output.diet);

    return {
        workout: workoutHtml,
        diet: dietHtml,
    };
  }
);


export async function getPersonalizedWorkout(
  input: PersonalizedWorkoutInput
): Promise<PersonalizedWorkoutOutput> {
  return getPersonalizedWorkoutFlow(input);
}
