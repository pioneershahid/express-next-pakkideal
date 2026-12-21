import { rejectCrossOrigin } from "@/lib/request-origin";
import { NextRequest, NextResponse } from "next/server";
import { InitiateAuthCommand } from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient, COGNITO_CLIENT_ID } from "@/lib/cognito";
import { AUTH_COOKIE_NAME } from "@/lib/backend";

/** Validate origin and credentials, call Cognito USER_PASSWORD_AUTH, then put the returned ID token in an HttpOnly cookie with the session expiry. */
export async function POST(req: NextRequest) {
  const rejected = rejectCrossOrigin(req.headers);
  if (rejected) return rejected;
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    const res = await cognitoClient.send(
      new InitiateAuthCommand({
        AuthFlow: "USER_PASSWORD_AUTH",
        ClientId: COGNITO_CLIENT_ID,
        AuthParameters: {
          USERNAME: email,
          PASSWORD: password,
        },
      })
    );

    const idToken = res.AuthenticationResult?.IdToken;
    if (!idToken) {
      return NextResponse.json({ message: "Authentication failed: no token returned" }, { status: 401 });
    }

    const response = NextResponse.json({ authenticated: true, email });
    const forwardedProto = req.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      .trim()
      .toLowerCase();
    const isHttps = forwardedProto
      ? forwardedProto === "https"
      : req.nextUrl.protocol === "https:";

    response.cookies.set(AUTH_COOKIE_NAME, idToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: res.AuthenticationResult?.ExpiresIn ?? 3600,
    });
    return response;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Sign in failed";
    return NextResponse.json({ message }, { status: 401 });
  }
}
