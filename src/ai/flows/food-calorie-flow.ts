
'use server';
/**
 * @fileOverview A food calorie lookup AI agent.
 *
 * - getFoodCalories - A function that handles the food calorie lookup process.
 * - FoodCalorieInput - The input type for the getFoodCalories function.
 * - FoodCalorieOutput - The return type for the getFoodCalories function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const FoodCalorieInputSchema = z.object({
  foodQuery: z.string().describe('The user\'s query about a food item and its quantity, e.g., "100g of rice" or "1 large banana". This can be empty if a photo is provided.'),
  photoDataUri: z.string().optional().describe("A photo of a food item, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type FoodCalorieInput = z.infer<typeof FoodCalorieInputSchema>;

const FoodCalorieOutputSchema = z.object({
  foodName: z.string().describe("The name of the food item identified from the query or photo."),
  quantity: z.string().describe("The quantity of the food item identified."),
  calories: z.number().describe("The estimated number of kilocalories (kcal) for the specified food and quantity."),
  description: z.string().describe("A brief description of the food and its caloric content."),
});
export type FoodCalorieOutput = z.infer<typeof FoodCalorieOutputSchema>;


export async function getFoodCalories(
  input: FoodCalorieInput
): Promise<FoodCalorieOutput> {
  return foodCalorieFlow(input);
}

const prompt = ai.definePrompt({
  name: 'foodCaloriePrompt',
  input: { schema: FoodCalorieInputSchema },
  output: { schema: FoodCalorieOutputSchema },
  prompt: `You are a helpful nutrition assistant. The user will provide a query and/or a photo of a food item. Your task is to analyze the input, identify the food and its quantity, and provide an estimated calorie count in kilocalories (kcal).

If a photo is provided, use it as the primary source for identification. The text query can be used for additional context like quantity.

User Query: {{{foodQuery}}}
{{#if photoDataUri}}
Photo: {{media url=photoDataUri}}
{{/if}}

Based on the available information, provide the food name, its quantity, and the estimated calories. Also, provide a short, helpful description.`,
});

const foodCalorieFlow = ai.defineFlow(
  {
    name: 'foodCalorieFlow',
    inputSchema: FoodCalorieInputSchema,
    outputSchema: FoodCalorieOutputSchema,
  },
  async (input) => {
    if (!input.foodQuery && !input.photoDataUri) {
      throw new Error("Either a food query or a photo must be provided.");
    }
    const { output } = await prompt(input);
    return output!;
  }
);
