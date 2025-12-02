'use server';
/**
 * @fileOverview Recommends tracks based on user listening history and preferences.
 *
 * - recommendTracksBasedOnHistory - A function that recommends tracks.
 * - RecommendTracksBasedOnHistoryInput - The input type for the recommendTracksBasedOnHistory function.
 * - RecommendTracksBasedOnHistoryOutput - The return type for the recommendTracksBasedOnHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendTracksBasedOnHistoryInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe(
      'A comma-separated list of song titles and artists the user has listened to recently.'
    ),
  preferences: z
    .string()
    .describe(
      'A description of the user\u2019s musical taste, including preferred genres, artists, and styles.'
    ),
});
export type RecommendTracksBasedOnHistoryInput = z.infer<
  typeof RecommendTracksBasedOnHistoryInputSchema
>;

const RecommendTracksBasedOnHistoryOutputSchema = z.object({
  recommendedTracks: z
    .string()
    .describe(
      'A comma-separated list of song titles and artists that the user might enjoy, based on their listening history and preferences.'
    ),
});
export type RecommendTracksBasedOnHistoryOutput = z.infer<
  typeof RecommendTracksBasedOnHistoryOutputSchema
>;

export async function recommendTracksBasedOnHistory(
  input: RecommendTracksBasedOnHistoryInput
): Promise<RecommendTracksBasedOnHistoryOutput> {
  return recommendTracksBasedOnHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendTracksBasedOnHistoryPrompt',
  input: {schema: RecommendTracksBasedOnHistoryInputSchema},
  output: {schema: RecommendTracksBasedOnHistoryOutputSchema},
  prompt: `Based on the user's listening history and preferences, recommend some new tracks they might enjoy.\n\nHere is their listening history: {{{listeningHistory}}}.\n\nHere are their preferences: {{{preferences}}}.\n\nRecommended Tracks:`,
});

const recommendTracksBasedOnHistoryFlow = ai.defineFlow(
  {
    name: 'recommendTracksBasedOnHistoryFlow',
    inputSchema: RecommendTracksBasedOnHistoryInputSchema,
    outputSchema: RecommendTracksBasedOnHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
