import { NextRequest, NextResponse } from "next/server";
import { ForgotPasswordCommand, ConfirmForgotPasswordCommand } from "@aws-sdk/client-cognito-identity-provider";
import { rejectCrossOrigin } from "@/lib/request-origin";
import { cognitoClient, COGNITO_CLIENT_ID } from "@/lib/cognito";
/** Request or confirm a Cognito password reset while avoiding account enumeration in the request response. */
export async function POST(req: NextRequest) {
  const rejected = rejectCrossOrigin(req.headers); if (rejected) return rejected;
  try { const { email, code, password } = await req.json(); if (typeof email !== "string" || !email || email.length > 254) return NextResponse.json({ message: "Enter a valid email address" }, { status: 400 });
    if (code !== undefined) { if (typeof code !== "string" || typeof password !== "string" || password.length < 8) return NextResponse.json({ message: "Provide a verification code and new password" }, { status: 400 }); await cognitoClient.send(new ConfirmForgotPasswordCommand({ ClientId: COGNITO_CLIENT_ID, Username: email, ConfirmationCode: code, Password: password })); return NextResponse.json({ message: "Password updated. Sign in with your new password." }); }
    try { await cognitoClient.send(new ForgotPasswordCommand({ ClientId: COGNITO_CLIENT_ID, Username: email })); } catch (error) { if (!(error instanceof Error) || !["UserNotFoundException", "InvalidParameterException"].includes(error.name)) throw error; } return NextResponse.json({ message: "If the account can be recovered, a verification code will be sent." });
  } catch { return NextResponse.json({ message: "Unable to finish password recovery. Check the code or try again later." }, { status: 400 }); }
}
