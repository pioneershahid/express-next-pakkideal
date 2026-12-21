import { rejectCrossOrigin } from "@/lib/request-origin";
import { NextRequest, NextResponse } from "next/server";
import { SignUpCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient, COGNITO_CLIENT_ID } from "@/lib/cognito";

/** Validate origin, read registration credentials and ask Cognito to create the account; return the confirmation requirement. */
export async function POST(req: NextRequest) {
  const rejected = rejectCrossOrigin(req.headers);
  if (rejected) return rejected;
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    const res = await cognitoClient.send(
      new SignUpCommand({
        ClientId: COGNITO_CLIENT_ID,
        Username: email,
        Password: password,
        UserAttributes: [{ Name: "email", Value: email }],
      })
    );

    return NextResponse.json({
      userConfirmed: Boolean(res.UserConfirmed),
      message: res.UserConfirmed
        ? "Account created. You can sign in now."
        : "Verification code sent to your email.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Sign up failed";
    return NextResponse.json({ message }, { status: 400 });
  }
}
