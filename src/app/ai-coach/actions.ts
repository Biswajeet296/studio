'use server';

import { personalizedWorkoutSuggestions } from '@/ai/flows/personalized-workout-suggestions';
import type { PersonalizedWorkoutSuggestionsInput } from '@/ai/flows/personalized-workout-suggestions';

export async function getWorkoutSuggestion(input: PersonalizedWorkoutSuggestionsInput) {
  try {
    const result = await personalizedWorkoutSuggestions(input);
    if (!result || !result.suggestedWorkout || !result.audio || !result.dietPlan) {
        throw new Error('AI failed to generate a suggestion.');
    }
    return { success: true, suggestion: result.suggestedWorkout, audio: result.audio, dietPlan: result.dietPlan };
  } catch (error) {
    console.error('AI Suggestion Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get suggestion: ${errorMessage}` };
  }
}
