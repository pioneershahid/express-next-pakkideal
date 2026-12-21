import { Request, Response, NextFunction } from "express";
import { createRemoteJWKSet, jwtVerify } from "jose";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email?: string;
    groups?: string[];
  };
}

const region = process.env.COGNITO_REGION ?? process.env.AWS_REGION ?? "us-east-1";
const userPoolId = process.env.COGNITO_USER_POOL_ID ?? "";
const clientId = process.env.COGNITO_CLIENT_ID ?? "";
const endpoint = process.env.AWS_ENDPOINT?.trim() || "";

/** Select the expected JWT issuer from configuration, the emulator endpoint, or the Cognito pool URL. JWT verification compares this value against the signed issuer claim. */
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

/** Lazily construct and reuse the public signing-key resolver. The keys verify the token signature without exposing a private signing key. */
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

/** Check signature, issuer, audience, token type and expiry. Return the trusted subject and optional email for downstream authorization. */
export async function verifyCognitoToken(token: string) {
  if (!userPoolId || !clientId) throw new Error("Cognito configuration is incomplete");
  const { payload } = await jwtVerify(token, getJwks(), {
    issuer: getIssuer(),
    audience: clientId,
  });
  if (!payload.sub || payload.token_use !== "id" || typeof payload.exp !== "number" || payload.exp <= Date.now() / 1000) {
    throw new Error("A valid Cognito ID token is required");
  }
  return {
    id: payload.sub,
    email: typeof payload.email === "string" ? payload.email : undefined,
    groups: Array.isArray(payload["cognito:groups"]) ? payload["cognito:groups"].filter((group): group is string => typeof group === "string") : [],
    expiresAt: payload.exp * 1000,
  };
}

/** Express middleware extracts the Bearer token and verifies it before calling next. Missing credentials return 401, invalid credentials return 403, and verified identity becomes req.user. */
export async function auth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  if (!userPoolId || !clientId) {
    return res.status(500).json({ message: "Cognito user pool or app client is not configured" });
  }

  const header = req.headers.authorization ?? "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: Bearer token required" });
  }

  try {
    const user = await verifyCognitoToken(header.slice(7).trim());
    req.user = { id: user.id, email: user.email, groups: user.groups };
    next();
  } catch (error) {
    console.error("Cognito token verification failed:", error instanceof Error ? error.message : String(error));
    return res.status(403).json({ message: "Forbidden: invalid or expired token" });
  }
}
