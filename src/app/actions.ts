"use server";

import { helpFindNewMusicViaAiAssistant } from "@/ai/flows/help-find-new-music-via-ai-assistant";
import { z } from "zod";

const schema = z.object({
  prompt: z.string().min(1, { message: "Please enter a prompt." }),
});

export type FormState = {
  prompt?: string;
  suggestion?: string;
  error?: string;
};

export async function getMusicSuggestion(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    prompt: formData.get("prompt"),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.prompt?.[0],
    };
  }

  const prompt = validatedFields.data.prompt;

  try {
    const suggestion = await helpFindNewMusicViaAiAssistant(prompt);
    return { prompt, suggestion };
  } catch (e) {
    console.error(e);
    return {
      prompt,
      error: "Sorry, I couldn't find any recommendations. Please try a different prompt.",
    };
  }
}
