'use server';

/**
 * @fileOverview This file defines a Genkit flow for sending alert emails.
 *
 * - sendAlertEmail - A flow that takes alert details and sends a formatted email.
 * - SendAlertEmailInput - The input type for the sendAlertEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { sendEmail } from '@/lib/email';
import { AlertEmail } from '@/emails/AlertEmail';

export const SendAlertEmailInputSchema = z.object({
  to: z.string().email().describe('The recipient email address.'),
  jobName: z.string().describe('The name of the job that triggered the alert.'),
  monitorName: z.string().describe('The name of the monitor that triggered the alert.'),
  failureReason: z.string().describe('A brief reason for the failure.'),
  timestamp: z.string().datetime().describe('The timestamp of the alert.'),
});

export type SendAlertEmailInput = z.infer<typeof SendAlertEmailInputSchema>;

export async function sendAlertEmail(
  input: SendAlertEmailInput
): Promise<void> {
  await sendAlertEmailFlow(input);
}

const sendAlertEmailFlow = ai.defineFlow(
  {
    name: 'sendAlertEmailFlow',
    inputSchema: SendAlertEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    const subject = `[Alert] Job Failure: ${input.jobName}`;

    await sendEmail({
      to: input.to,
      subject,
      react: AlertEmail({
        jobName: input.jobName,
        monitorName: input.monitorName,
        failureReason: input.failureReason,
        timestamp: new Date(input.timestamp),
      }),
    });
  }
);
