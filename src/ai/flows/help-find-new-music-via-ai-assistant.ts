'use server';

/**
 * @fileOverview An AI assistant that suggests new music based on a text prompt.
 *
 * - helpFindNewMusicViaAiAssistant - A function that suggests new music based on a text prompt.
 * - HelpFindNewMusicViaAiAssistantInput - The input type for the helpFindNewMusicViaAiAssistant function.
 * - HelpFindNewMusicViaAiAssistantOutput - The return type for the helpFindNewMusicViaAiAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HelpFindNewMusicViaAiAssistantInputSchema = z.string().describe('A text prompt describing the desired music, e.g., a genre, mood, or artist.');
export type HelpFindNewMusicViaAiAssistantInput = z.infer<typeof HelpFindNewMusicViaAiAssistantInputSchema>;

const HelpFindNewMusicViaAiAssistantOutputSchema = z.string().describe('A list of suggested songs and artists based on the text prompt.');
export type HelpFindNewMusicViaAiAssistantOutput = z.infer<typeof HelpFindNewMusicViaAiAssistantOutputSchema>;

export async function helpFindNewMusicViaAiAssistant(input: HelpFindNewMusicViaAiAssistantInput): Promise<HelpFindNewMusicViaAiAssistantOutput> {
  return helpFindNewMusicViaAiAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'helpFindNewMusicViaAiAssistantPrompt',
  input: {schema: HelpFindNewMusicViaAiAssistantInputSchema},
  output: {schema: HelpFindNewMusicViaAiAssistantOutputSchema},
  prompt: `You are a personal music assistant. A user is looking for new music recommendations.
  Based on their prompt, suggest songs and artists that they might enjoy.
  Return a list of song and artist recommendations. 
  Here is their prompt: {{{$input}}}`, // referencing $input to get the prompt string
});

const helpFindNewMusicViaAiAssistantFlow = ai.defineFlow(
  {
    name: 'helpFindNewMusicViaAiAssistantFlow',
    inputSchema: HelpFindNewMusicViaAiAssistantInputSchema,
    outputSchema: HelpFindNewMusicViaAiAssistantOutputSchema,
  },
  async input => {
    const {text} = await ai.generate({
      prompt: prompt.prompt,
      model: 'googleai/gemini-2.5-flash',
      input
    });

    return text!;
  }
);
