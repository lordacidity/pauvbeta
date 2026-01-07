import { Amplify } from 'aws-amplify';
import outputs from './amplify_outputs.json';

// This connects your Universal App to the AWS resources currently deploying
Amplify.configure(outputs);