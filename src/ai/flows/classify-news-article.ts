'use server';

/**
 * @fileOverview Classifies a news article as REAL or FAKE using GenAI.
 *
 * - classifyNewsArticle - A function that classifies the news article.
 * - ClassifyNewsArticleInput - The input type for the classifyNewsArticle function.
 * - ClassifyNewsArticleOutput - The return type for the classifyNewsArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyNewsArticleInputSchema = z.object({
  articleText: z.string().describe('The text content of the news article.'),
});

export type ClassifyNewsArticleInput = z.infer<typeof ClassifyNewsArticleInputSchema>;

const ClassifyNewsArticleOutputSchema = z.object({
  classification: z.enum(['REAL', 'FAKE']).describe('The classification of the news article as either REAL or FAKE.'),
  reasoning: z.string().describe('A brief explanation for the classification.'),
});

export type ClassifyNewsArticleOutput = z.infer<typeof ClassifyNewsArticleOutputSchema>;

export async function classifyNewsArticle(input: ClassifyNewsArticleInput): Promise<ClassifyNewsArticleOutput> {
  return classifyNewsArticleFlow(input);
}

const classifyNewsArticlePrompt = ai.definePrompt({
  name: 'classifyNewsArticlePrompt',
  input: {schema: ClassifyNewsArticleInputSchema},
  output: {schema: ClassifyNewsArticleOutputSchema},
  prompt: `You are an expert fact-checker. Your task is to analyze the following news article and determine if it is REAL or FAKE news. 
  
  Provide a classification ('REAL' or 'FAKE') and a brief reasoning for your decision. Consider factors like sensationalism, lack of sources, and emotional language.

  Article Text:
  {{{articleText}}}`,
});

const classifyNewsArticleFlow = ai.defineFlow(
  {
    name: 'classifyNewsArticleFlow',
    inputSchema: ClassifyNewsArticleInputSchema,
    outputSchema: ClassifyNewsArticleOutputSchema,
  },
  async input => {
    const {output} = await classifyNewsArticlePrompt(input);
    return output!;
  }
);
