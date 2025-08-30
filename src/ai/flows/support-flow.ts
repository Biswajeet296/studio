
'use server';
/**
 * @fileOverview An AI customer support agent.
 *
 * - getSupportResponse - A function that handles generating a support response.
 * - SupportInputSchema - The input type for the getSupportResponse function.
 * - SupportOutputSchema - The return type for the getSupportResponse function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const SupportInputSchema = z.string();
export const SupportOutputSchema = z.string();

export type SupportInput = z.infer<typeof SupportInputSchema>;
export type SupportOutput = z.infer<typeof SupportOutputSchema>;

export async function getSupportResponse(
  input: SupportInput
): Promise<SupportOutput> {
  return supportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'supportPrompt',
  input: { schema: SupportInputSchema },
  output: { schema: SupportOutputSchema },
  prompt: `You are a friendly and helpful customer support agent for "HomeFit", a home fitness application. Your goal is to provide clear and concise answers to user questions.

You have knowledge about the following features of the app:
- Dashboard: The main landing page.
- Workouts: A library of exercises for different muscle groups.
- Progress: A page to track completed exercises and weekly activity.
- AI Trainer: A premium feature to generate personalized workout plans based on user goals, fitness level, gender, and available equipment.
- Music: A page to connect to music services.
- Profile: A page showing user details, stats, and activity.
- Subscription: Free and Premium plans. The premium plan costs ₹29/year and unlocks the AI Trainer.
- Admin: A dashboard for administrators to manage app content.

Based on the user's question, provide a helpful and accurate response. Keep your answers brief and to the point.

User's Question:
"{{{input}}}"
`,
});

const supportFlow = ai.defineFlow(
  {
    name: 'supportFlow',
    inputSchema: SupportInputSchema,
    outputSchema: SupportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
