import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource.js'; // Added .js extension
import { data } from './data/resource.js'; // Added .js extension
defineBackend({
    auth,
    data,
});
