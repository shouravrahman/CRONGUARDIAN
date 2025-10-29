'use server';

import { Resend } from 'resend';
import * as React from 'react';

const resend = new Resend(process.env.RESEND_API_KEY);
const fromEmail = process.env.RESEND_FROM_EMAIL;

export const sendEmail = async ({
  to,
  subject,
  react,
}: {
  to: string | string[];
  subject: string;
  react: React.ReactElement;
}) => {
  if (!fromEmail) {
    throw new Error(
      'RESEND_FROM_EMAIL environment variable is not set.'
    );
  }

  try {
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to,
      subject,
      react,
    });

    if (error) {
      console.error('Error sending email:', error);
      throw new Error('Failed to send email.');
    }

    return data;
  } catch (error) {
    console.error('An unexpected error occurred while sending email:', error);
    throw error;
  }
};
