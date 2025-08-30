
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { marked } from 'marked';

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
