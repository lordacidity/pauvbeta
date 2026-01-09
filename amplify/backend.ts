import { defineBackend } from '@aws-amplify/backend';
import { PolicyStatement } from 'aws-cdk-lib/aws-iam';
import { auth } from './auth/resource.js'; // Added .js extension
import { data } from './data/resource.js'; // Added .js extension
import { sendEmailFunction } from './functions/send-email/resource.js';

const backend = defineBackend({
  auth,
  data,
  sendEmailFunction,
});

sendEmailFunction.resources.lambda.grantPrincipal.addToPrincipalPolicy(
  new PolicyStatement({
    actions: ['ses:SendEmail', 'ses:SendRawEmail'],
    resources: ['*'],
  }),
);