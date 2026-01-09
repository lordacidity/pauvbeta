import { type ClientSchema, a, defineData } from '@aws-amplify/backend';
import { sendEmailFunction } from '../functions/send-email/resource.js';

const schema = a.schema({
  SendIssuerFormResult: a.customType({
    success: a.boolean(),
  }),
  sendIssuerForm: a
    .mutation()
    .arguments({
      ticker: a.string().required(),
      fullName: a.string().required(),
      email: a.email().required(),
      tag: a.string().required(),
    })
    .returns(a.ref('SendIssuerFormResult'))
    .authorization((allow) => [allow.publicApiKey()])
    .handler(a.handler.function(sendEmailFunction)),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});
