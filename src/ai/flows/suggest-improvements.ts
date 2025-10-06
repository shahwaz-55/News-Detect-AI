// src/ai/flows/suggest-improvements.ts
'use server';

/**
 * @fileOverview This file contains a Genkit flow that suggests improvements to data preprocessing steps or model training parameters.
 *
 * - suggestImprovements - A function that takes the current model evaluation metrics and suggests improvements using GenAI.
 * - SuggestImprovementsInput - The input type for the suggestImprovements function.
 * - SuggestImprovementsOutput - The return type for the suggestImprovements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImprovementsInputSchema = z.object({
  accuracy: z.number().describe('The accuracy of the model.'),
  precision: z.number().describe('The precision of the model.'),
  recall: z.number().describe('The recall of the model.'),
  f1Score: z.number().describe('The F1-score of the model.'),
  preprocessingSteps: z.string().describe('Description of the current preprocessing steps.'),
  modelParameters: z.string().describe('Description of the current model parameters.'),
});
export type SuggestImprovementsInput = z.infer<typeof SuggestImprovementsInputSchema>;

const SuggestImprovementsOutputSchema = z.object({
  suggestions: z.string().describe('Suggestions for improving the data preprocessing steps or model training parameters.'),
});
export type SuggestImprovementsOutput = z.infer<typeof SuggestImprovementsOutputSchema>;

export async function suggestImprovements(input: SuggestImprovementsInput): Promise<SuggestImprovementsOutput> {
  return suggestImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestImprovementsPrompt',
  input: {schema: SuggestImprovementsInputSchema},
  output: {schema: SuggestImprovementsOutputSchema},
  prompt: `You are an expert in machine learning model optimization. Based on the current model evaluation metrics, preprocessing steps, and model parameters, suggest improvements to the data preprocessing steps or model training parameters to improve the model performance.

Current Model Evaluation Metrics:
Accuracy: {{accuracy}}
Precision: {{precision}}
Recall: {{recall}}
F1-score: {{f1Score}}

Current Preprocessing Steps: {{preprocessingSteps}}
Current Model Parameters: {{modelParameters}}

Suggestions:`,
});

const suggestImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestImprovementsFlow',
    inputSchema: SuggestImprovementsInputSchema,
    outputSchema: SuggestImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
