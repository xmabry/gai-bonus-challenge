#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { GaiBonusChallengeStack } from '../lib/gai-bonus-challenge-stack';

const app = new cdk.App();
new GaiBonusChallengeStack(app, 'GaiBonusChallengeStack', {
  /* Uncomment and specify environment details if needed
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
  */
  description: 'GAI Bonus Challenge Stack - Sample AWS resources deployed via CDK'
});

app.synth();
