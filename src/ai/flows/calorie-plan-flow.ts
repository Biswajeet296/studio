
'use server';
/**
 * @fileOverview An AI agent for generating calorie plans.
 *
 * - generateCaloriePlan - A function that handles the calorie plan generation.
 * - GenerateCaloriePlanInput - The input type for the function.
 * - GenerateCaloriePlanOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateCaloriePlanInputSchema = z.object({
  gender: z.enum(['boy', 'girl']).describe("The user's gender."),
  age: z.number().describe("The user's age in years."),
  height: z.number().describe("The user's height in centimeters."),
  weight: z.number().describe("The user's weight in kilograms."),
  activityLevel: z
    .enum(['sedentary', 'lightly_active', 'moderately_active', 'very_active', 'extra_active'])
    .describe('The daily activity level of the user.'),
  goal: z
    .enum(['maintain', 'mild_weight_loss', 'weight_loss', 'mild_weight_gain', 'weight_gain'])
    .describe('The user\'s primary weight goal.'),
});
export type GenerateCaloriePlanInput = z.infer<typeof GenerateCaloriePlanInputSchema>;

const MealSchema = z.object({
    name: z.string().describe('The name of the meal (e.g., "Breakfast", "Lunch").'),
    calories: z.number().describe('Estimated calories for the meal.'),
    description: z.string().describe('A brief description of the meal suggestion.'),
});

const GenerateCaloriePlanOutputSchema = z.object({
  planTitle: z.string().describe("A catchy title for the calorie plan."),
  dailyCalories: z.number().describe('The recommended total daily calorie intake.'),
  weeklyCalories: z.number().describe('The recommended total weekly calorie intake.'),
  monthlyCalories: z.number().describe('The recommended total monthly calorie intake.'),
  dailyMealPlan: z.array(MealSchema).describe("A sample meal plan for one day."),
});
export type GenerateCaloriePlanOutput = z.infer<typeof GenerateCaloriePlanOutputSchema>;


export async function generateCaloriePlan(
  input: GenerateCaloriePlanInput
): Promise<GenerateCaloriePlanOutput> {
  return generateCaloriePlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaloriePlanPrompt',
  input: { schema: GenerateCaloriePlanInputSchema },
  output: { schema: GenerateCaloriePlanOutputSchema },
  prompt: `You are an expert nutritionist. Your task is to create a personalized calorie plan based on user-provided data.

User Details:
- Gender: {{{gender}}}
- Age: {{{age}}}
- Height: {{{height}}} cm
- Weight: {{{weight}}} kg
- Activity Level: {{{activityLevel}}}
- Goal: {{{goal}}}

Instructions:
1.  Calculate the user's Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation.
    - For men: BMR = 10 * weight (kg) + 6.25 * height (cm) - 5 * age (y) + 5
    - For women: BMR = 10 * weight (kg) + 6.25 * height (cm) - 5 * age (y) - 161
2.  Calculate the Total Daily Energy Expenditure (TDEE) by multiplying the BMR by the appropriate activity factor:
    - Sedentary (little or no exercise): 1.2
    - Lightly active (light exercise/sports 1-3 days/week): 1.375
    - Moderately active (moderate exercise/sports 3-5 days/week): 1.55
    - Very active (hard exercise/sports 6-7 days a week): 1.725
    - Extra active (very hard exercise/sports & physical job): 1.9
3.  Adjust the TDEE based on the user's goal to determine the final daily calorie target:
    - maintain: TDEE
    - mild_weight_loss: TDEE - 250
    - weight_loss: TDEE - 500
    - mild_weight_gain: TDEE + 250
    - weight_gain: TDEE + 500
4.  Set the 'dailyCalories' field to this final calculated value.
5.  Calculate 'weeklyCalories' (dailyCalories * 7) and 'monthlyCalories' (dailyCalories * 30).
6.  Create a sample one-day meal plan ('dailyMealPlan') that adds up to the calculated 'dailyCalories'. The plan should include Breakfast, Lunch, Dinner, and Snacks.
7.  Provide a 'planTitle' for the overall plan.
`,
});

const generateCaloriePlanFlow = ai.defineFlow(
  {
    name: 'generateCaloriePlanFlow',
    inputSchema: GenerateCaloriePlanInputSchema,
    outputSchema: GenerateCaloriePlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
