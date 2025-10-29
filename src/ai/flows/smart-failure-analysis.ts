'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing job failures using AI.
 *
 * - analyzeJobFailure - Analyzes job failure logs and provides insights and suggestions.
 * - AnalyzeJobFailureInput - The input type for the analyzeJobFailure function.
 * - AnalyzeJobFailureOutput - The return type for the analyzeJobFailure function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeJobFailureInputSchema = z.object({
  jobLogs: z
    .string()
    .describe('The logs from the failed job.')
});

export type AnalyzeJobFailureInput = z.infer<typeof AnalyzeJobFailureInputSchema>;

const AnalyzeJobFailureOutputSchema = z.object({
  insights: z.string().describe('AI-generated insights into the cause of the failure.'),
  suggestedFixes: z.string().describe('AI-generated suggestions for fixing the failure.'),
});

export type AnalyzeJobFailureOutput = z.infer<typeof AnalyzeJobFailureOutputSchema>;

export async function analyzeJobFailure(input: AnalyzeJobFailureInput): Promise<AnalyzeJobFailureOutput> {
  return analyzeJobFailureFlow(input);
}

const analyzeJobFailurePrompt = ai.definePrompt({
  name: 'analyzeJobFailurePrompt',
  input: {schema: AnalyzeJobFailureInputSchema},
  output: {schema: AnalyzeJobFailureOutputSchema},
  prompt: `You are an AI expert in debugging and diagnosing software failures.

  Analyze the following job logs and provide insights into the potential cause of the failure and suggest possible fixes.

  Job Logs:
  {{jobLogs}}

  Provide your response in the following format:

  Insights: [AI-generated insights into the cause of the failure]
  Suggested Fixes: [AI-generated suggestions for fixing the failure]`,
});

const analyzeJobFailureFlow = ai.defineFlow(
  {
    name: 'analyzeJobFailureFlow',
    inputSchema: AnalyzeJobFailureInputSchema,
    outputSchema: AnalyzeJobFailureOutputSchema,
  },
  async input => {
    const {output} = await analyzeJobFailurePrompt(input);
    return output!;
  }
);
