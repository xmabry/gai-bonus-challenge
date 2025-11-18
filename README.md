# gai-bonus-challenge

AWS CDK Infrastructure deployment project with GitHub Actions automation.

## Overview

This project uses AWS CDK (Cloud Development Kit) to define and deploy AWS infrastructure as code. The deployment is automated using GitHub Actions.

## Infrastructure

The CDK stack (`GaiBonusChallengeStack`) deploys the following AWS resources:

- **S3 Bucket**: Encrypted bucket with automatic object deletion on stack removal
- **SNS Topic**: Message notification topic for pub/sub patterns
- **SQS Queue**: Message queue with 300-second visibility timeout

## Prerequisites

- Node.js 20 or later
- AWS Account with CDK bootstrapped
- GitHub repository secrets configured:
  - `AWS_ROLE_ARN`: IAM role ARN for GitHub Actions OIDC authentication
  - `AWS_REGION`: Target AWS region for deployment

## Local Development

### Install Dependencies

```bash
npm install
```

### Build

```bash
npm run build
```

### Run Tests

```bash
npm test
```

### Synthesize CloudFormation

```bash
npx cdk synth
```

### Deploy (requires AWS credentials)

```bash
npx cdk deploy
```

## GitHub Actions Workflow

The `.github/workflows/deploy-cdk.yml` workflow automatically deploys the CDK stack when changes are pushed to the `main` branch or manually triggered via workflow dispatch.

### Workflow Steps

1. Checkout code
2. Setup Node.js 20 with npm caching
3. Install dependencies
4. Build TypeScript code
5. Run tests
6. Configure AWS credentials using OIDC
7. Synthesize CDK stack
8. Deploy to AWS

### Required Secrets

Configure these secrets in your GitHub repository settings:

- `AWS_ROLE_ARN`: The ARN of the IAM role that GitHub Actions will assume (e.g., `arn:aws:iam::123456789012:role/GitHubActionsRole`)
- `AWS_REGION`: The AWS region to deploy to (e.g., `us-east-1`)

### Setting up AWS OIDC for GitHub Actions

1. Create an OIDC identity provider in AWS IAM for GitHub
2. Create an IAM role with trust policy allowing GitHub Actions
3. Attach necessary permissions to the role (CDK deployment requires broad permissions)
4. Add the role ARN to GitHub secrets

## Project Structure

```
├── .github/
│   └── workflows/
│       └── deploy-cdk.yml    # GitHub Actions workflow
├── bin/
│   └── gai-bonus-challenge.ts # CDK app entry point
├── lib/
│   └── gai-bonus-challenge-stack.ts # CDK stack definition
├── test/
│   └── gai-bonus-challenge.test.ts # CDK stack tests
├── cdk.json                   # CDK configuration
├── package.json               # Node.js dependencies
├── tsconfig.json              # TypeScript configuration
└── jest.config.js             # Jest test configuration
```

## License

MIT