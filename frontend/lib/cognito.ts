import { CognitoIdentityProviderClient } from "@aws-sdk/client-cognito-identity-provider";

const region = process.env.AWS_REGION ?? "us-east-1";
const endpoint = process.env.AWS_ENDPOINT?.trim() || undefined;

export const COGNITO_CLIENT_ID = process.env.COGNITO_CLIENT_ID ?? "";

export const cognitoClient = new CognitoIdentityProviderClient({
  region,
  ...(endpoint ? { endpoint } : {}),
});
