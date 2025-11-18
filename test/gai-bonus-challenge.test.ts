import * as cdk from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import * as GaiBonusChallenge from '../lib/gai-bonus-challenge-stack';

test('Stack creates S3 bucket', () => {
  const app = new cdk.App();
  const stack = new GaiBonusChallenge.GaiBonusChallengeStack(app, 'MyTestStack');
  const template = Template.fromStack(stack);

  template.resourceCountIs('AWS::S3::Bucket', 1);
});

test('Stack creates SNS topic', () => {
  const app = new cdk.App();
  const stack = new GaiBonusChallenge.GaiBonusChallengeStack(app, 'MyTestStack');
  const template = Template.fromStack(stack);

  template.resourceCountIs('AWS::SNS::Topic', 1);
});

test('Stack creates SQS queue', () => {
  const app = new cdk.App();
  const stack = new GaiBonusChallenge.GaiBonusChallengeStack(app, 'MyTestStack');
  const template = Template.fromStack(stack);

  template.resourceCountIs('AWS::SQS::Queue', 1);
});
