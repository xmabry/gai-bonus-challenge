import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as sns from 'aws-cdk-lib/aws-sns';
import * as sqs from 'aws-cdk-lib/aws-sqs';

export class GaiBonusChallengeStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create an S3 bucket with encryption enabled
    const bucket = new s3.Bucket(this, 'GaiBucket', {
      encryption: s3.BucketEncryption.S3_MANAGED,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      versioned: false,
      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,
    });

    // Create an SNS topic
    const topic = new sns.Topic(this, 'GaiTopic', {
      displayName: 'GAI Bonus Challenge Topic',
    });

    // Create an SQS queue
    const queue = new sqs.Queue(this, 'GaiQueue', {
      visibilityTimeout: cdk.Duration.seconds(300),
    });

    // Output the bucket name
    new cdk.CfnOutput(this, 'BucketName', {
      value: bucket.bucketName,
      description: 'The name of the S3 bucket',
    });

    // Output the topic ARN
    new cdk.CfnOutput(this, 'TopicArn', {
      value: topic.topicArn,
      description: 'The ARN of the SNS topic',
    });

    // Output the queue URL
    new cdk.CfnOutput(this, 'QueueUrl', {
      value: queue.queueUrl,
      description: 'The URL of the SQS queue',
    });
  }
}
