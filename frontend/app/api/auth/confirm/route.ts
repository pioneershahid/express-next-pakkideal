import { rejectCrossOrigin } from "@/lib/request-origin";
import { NextRequest, NextResponse } from "next/server";
import { ConfirmSignUpCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient, COGNITO_CLIENT_ID } from "@/lib/cognito";

/** Validate origin and pass the email and confirmation code to Cognito so the account can sign in. */
export async function POST(req: NextRequest) {
  const rejected = rejectCrossOrigin(req.headers);
  if (rejected) return rejected;
  try {
    const { email, code } = await req.json();
    if (!email || !code) {
      return NextResponse.json({ message: "Email and verification code are required" }, { status: 400 });
    }

    await cognitoClient.send(
      new ConfirmSignUpCommand({
        ClientId: COGNITO_CLIENT_ID,
        Username: email,
        ConfirmationCode: code,
      })
    );

    return NextResponse.json({ message: "Email verified. You can now sign in." });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Verification failed";
    return NextResponse.json({ message }, { status: 400 });
  }
}
