import { Request, Response, NextFunction } from "express";
import { createRemoteJWKSet, jwtVerify } from "jose";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email?: string;
  };
}

const region = process.env.COGNITO_REGION ?? process.env.AWS_REGION ?? "us-east-1";
const userPoolId = process.env.COGNITO_USER_POOL_ID ?? "";
const clientId = process.env.COGNITO_CLIENT_ID ?? "";
const endpoint = process.env.AWS_ENDPOINT?.trim() || "";

function getIssuer(): string {
  const configuredIssuer = process.env.COGNITO_ISSUER?.trim();
  if (configuredIssuer) {
    return configuredIssuer.replace(/\/$/, "");
  }
  if (endpoint) {
    return `${endpoint.replace(/\/$/, "")}/${userPoolId}`;
  }
  return `https://cognito-idp.${region}.amazonaws.com/${userPoolId}`;
}

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;

function getJwks() {
  if (!jwks) {
    // The issuer claim and the network address for fetching keys can differ.
    const jwksBase = endpoint
      ? `${endpoint.replace(/\/$/, "")}/${userPoolId}`
      : getIssuer();
    const jwksUrl = new URL(`${jwksBase}/.well-known/jwks.json`);
    jwks = createRemoteJWKSet(jwksUrl);
  }
  return jwks;
}

export async function auth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  if (!userPoolId) {
    return res.status(500).json({ message: "COGNITO_USER_POOL_ID is not configured" });
  }

  const header = req.headers.authorization ?? "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: Bearer token required" });
  }

  const token = header.slice(7).trim();
  try {
    const { payload } = await jwtVerify(token, getJwks(), {
      issuer: getIssuer(),
      ...(clientId ? { audience: clientId } : {}),
    });

    if (!payload.sub) {
      return res.status(403).json({ message: "Forbidden: missing subject claim" });
    }

    req.user = {
      id: payload.sub,
      email: typeof payload.email === "string" ? payload.email : undefined,
    };
    next();
  } catch (error) {
    // Keep the API response generic, but log the verification reason locally
    // so issuer, audience, expiry, signature, and JWKS failures are diagnosable.
    const tokenIssuer =
      error && typeof error === "object" && "payload" in error
        ? (error as { payload?: { iss?: unknown } }).payload?.iss
        : undefined;
    console.error("Cognito token verification failed:", {
      expectedIssuer: getIssuer(),
      tokenIssuer,
      error: error instanceof Error ? error.message : String(error),
    });
    return res.status(403).json({ message: "Forbidden: invalid or expired token" });
  }
}
