import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses';
import type { Schema } from '../../data/resource';

const sesClient = new SESClient({});

export const handler: Schema['sendIssuerForm']['functionHandler'] = async (event) => {
  const ticker = event.arguments.ticker?.trim();
  const fullName = event.arguments.fullName?.trim();
  const email = event.arguments.email?.trim();
  const tag = event.arguments.tag?.trim();

  if (!ticker || !fullName || !email || !tag) {
    return { success: false };
  }

  const subject = `New issuer form from ${fullName} (${ticker})`;
  const body = `Ticker: ${ticker}\nName: ${fullName}\nEmail: ${email}\nTag: ${tag}`;

  try {
    await sesClient.send(
      new SendEmailCommand({
        Destination: { ToAddresses: ['lacid@pauv.com'] },
        Message: {
          Subject: { Data: subject },
          Body: { Text: { Data: body } },
        },
        Source: 'lacid@pauv.com',
        ReplyToAddresses: [email],
      }),
    );

    return { success: true };
  } catch (error) {
    console.error('Failed to send issuer form email', error);
    return { success: false };
  }
};
