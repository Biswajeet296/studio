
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
import wav from 'wav';
import {googleAI} from '@genkit-ai/googleai';

const PersonalizedWorkoutSuggestionsInputSchema = z.object({
  gender: z.string().describe("The user's gender (e.g., 'boy', 'girl')."),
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
    .describe('A personalized workout suggestion based on the user input, formatted as Markdown.'),
  dietPlan: z
    .string()
    .describe('A personalized diet plan to complement the workout.'),
  audio: z.string().describe('The personalized workout suggestion as a base64 encoded WAV audio file.'),
});

export type PersonalizedWorkoutSuggestionsOutput = z.infer<
  typeof PersonalizedWorkoutSuggestionsOutputSchema
>;

export async function personalizedWorkoutSuggestions(
  input: PersonalizedWorkoutSuggestionsInput
): Promise<PersonalizedWorkoutSuggestionsOutput> {
  return personalizedWorkoutSuggestionsFlow(input);
}

const textPrompt = ai.definePrompt({
  name: 'personalizedWorkoutSuggestionsTextPrompt',
  input: {schema: PersonalizedWorkoutSuggestionsInputSchema},
  output: {schema: z.object({suggestedWorkout: z.string(), dietPlan: z.string()})},
  prompt: `You are a personal trainer who provides personalized workout and diet suggestions based on the user's gender, fitness goals, experience level, and available equipment.

  Gender: {{{gender}}}
  Fitness Goals: {{{fitnessGoals}}}
  Experience Level: {{{experienceLevel}}}
  Available Equipment: {{{availableEquipment}}}

  Provide a detailed workout suggestion that is tailored to the user's specific needs and constraints.
  Your suggestion should be encouraging and motivational.
  Format the workout as a markdown bulleted list.

  Also, provide a complementary diet plan that is suitable for the user's gender and goals.
  Format the diet plan as a separate paragraph.
  `,
});

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const personalizedWorkoutSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutSuggestionsFlow',
    inputSchema: PersonalizedWorkoutSuggestionsInputSchema,
    outputSchema: PersonalizedWorkoutSuggestionsOutputSchema,
  },
  async input => {
    // Generate the text first
    const textResult = await textPrompt(input);

    const suggestedWorkout = textResult.output?.suggestedWorkout ?? '';
    const dietPlan = textResult.output?.dietPlan ?? '';

    if (!suggestedWorkout || !dietPlan) {
       throw new Error('Failed to generate workout or diet plan text.');
    }
    
    // Now generate the audio from the generated text
    const fullTextForAudio = `${suggestedWorkout}\n\nHere is your diet plan: ${dietPlan}`;

    const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
            voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
            },
        },
        prompt: fullTextForAudio,
    });

    if (!media) {
        throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
        media.url.substring(media.url.indexOf(',') + 1),
        'base64'
    );
    const audioWav = await toWav(audioBuffer);
    
    return {
      suggestedWorkout,
      dietPlan,
      audio: 'data:audio/wav;base64,' + audioWav,
    };
  }
);
