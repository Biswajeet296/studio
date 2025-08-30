'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized workout suggestions.
 *
 * - personalizedWorkoutSuggestions - A function that suggests workout routines or exercises based on user input.
 * - PersonalizedWorkoutSuggestionsInput - The input type for the personalizedWorkoutSuggestions function.
 * - PersonalizedWorkoutSuggestionsOutput - The return type for the personalizedWorkoutSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutSuggestionsInputSchema = z.object({
  fitnessGoals: z
    .string()
    .describe('The user fitness goals, e.g., weight loss, muscle gain, endurance.'),
  experienceLevel: z
    .string()
    .describe('The user experience level, e.g., beginner, intermediate, advanced.'),
  availableEquipment: z
    .string()
    .describe('The available equipment for the workout, e.g., dumbbells, barbell, bodyweight.'),
});

export type PersonalizedWorkoutSuggestionsInput = z.infer<
  typeof PersonalizedWorkoutSuggestionsInputSchema
>;

const PersonalizedWorkoutSuggestionsOutputSchema = z.object({
  suggestedWorkout: z
    .string()
    .describe('A personalized workout suggestion based on the user input.'),
});

export type PersonalizedWorkoutSuggestionsOutput = z.infer<
  typeof PersonalizedWorkoutSuggestionsOutputSchema
>;

export async function personalizedWorkoutSuggestions(
  input: PersonalizedWorkoutSuggestionsInput
): Promise<PersonalizedWorkoutSuggestionsOutput> {
  return personalizedWorkoutSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutSuggestionsPrompt',
  input: {schema: PersonalizedWorkoutSuggestionsInputSchema},
  output: {schema: PersonalizedWorkoutSuggestionsOutputSchema},
  prompt: `You are a personal trainer who provides personalized workout suggestions based on the user's fitness goals, experience level, and available equipment.

  Fitness Goals: {{{fitnessGoals}}}
  Experience Level: {{{experienceLevel}}}
  Available Equipment: {{{availableEquipment}}}

  Provide a detailed workout suggestion that is tailored to the user's specific needs and constraints.
  Your suggestion should be encouraging and motivational.
  Format the output as a paragraph.
  `,
});

const personalizedWorkoutSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutSuggestionsFlow',
    inputSchema: PersonalizedWorkoutSuggestionsInputSchema,
    outputSchema: PersonalizedWorkoutSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
