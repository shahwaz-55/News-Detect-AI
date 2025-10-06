// src/ai/flows/explain-model-evaluation.ts
'use server';

/**
 * @fileOverview Explains the model evaluation metrics using GenAI.
 *
 * - explainModelEvaluation - A function that takes evaluation metrics as input and returns a GenAI-powered explanation.
 * - ExplainModelEvaluationInput - The input type for the explainModelEvaluation function.
 * - ExplainModelEvaluationOutput - The return type for the explainModelEvaluation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainModelEvaluationInputSchema = z.object({
  accuracy: z.number().describe('The accuracy of the model.'),
  precision: z.number().describe('The precision of the model.'),
  recall: z.number().describe('The recall of the model.'),
  f1Score: z.number().describe('The F1-score of the model.'),
});
export type ExplainModelEvaluationInput = z.infer<typeof ExplainModelEvaluationInputSchema>;

const ExplainModelEvaluationOutputSchema = z.object({
  explanation: z.string().describe('A GenAI-powered explanation of the evaluation metrics.'),
});
export type ExplainModelEvaluationOutput = z.infer<typeof ExplainModelEvaluationOutputSchema>;

export async function explainModelEvaluation(input: ExplainModelEvaluationInput): Promise<ExplainModelEvaluationOutput> {
  return explainModelEvaluationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainModelEvaluationPrompt',
  input: {schema: ExplainModelEvaluationInputSchema},
  output: {schema: ExplainModelEvaluationOutputSchema},
  prompt: `You are an AI expert explaining machine learning model evaluation metrics to a user.
  Given the following evaluation metrics, provide a clear and concise explanation of what they mean and how they relate to the model's performance in detecting fake news.

  Accuracy: {{accuracy}}
  Precision: {{precision}}
  Recall: {{recall}}
  F1-score: {{f1Score}}

  Focus on explaining the implications of these metrics for the user's ability to trust the model's predictions.
`,
});

const explainModelEvaluationFlow = ai.defineFlow(
  {
    name: 'explainModelEvaluationFlow',
    inputSchema: ExplainModelEvaluationInputSchema,
    outputSchema: ExplainModelEvaluationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
