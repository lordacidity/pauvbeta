import { defineFunction } from '@aws-amplify/backend';

export const sendEmailFunction = defineFunction({
  name: 'send-email',
  entry: './handler.ts',
  timeoutSeconds: 15,
});
