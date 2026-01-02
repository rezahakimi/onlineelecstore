import { SignJWT, jwtVerify } from "jose";

const ACCESS_TOKEN_TTL_SECONDS =
  Number(process.env.ACCESS_TOKEN_TTL ?? 900);
const REFRESH_TOKEN_TTL_SECONDS =
  Number(process.env.REFRESH_TOKEN_TTL ?? 2592000);

function getSecret(key: string): Uint8Array {
  const secret = process.env[key];
  if (!secret) {
    throw new Error(`Missing env ${key}`);
  }
  return new TextEncoder().encode(secret);
}

export type JwtPayload = {
  sub: string;
  sessionId: string;
  roles: string[];
  permissions: string[];
  type: "access" | "refresh";
  email?: string;
  name?: string | null;
};

export async function signAccessToken(payload: Omit<JwtPayload, "type">) {
  const now = Math.floor(Date.now() / 1000);
  return await new SignJWT({ ...payload, type: "access" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt(now)
    .setExpirationTime(now + ACCESS_TOKEN_TTL_SECONDS)
    .sign(getSecret("JWT_ACCESS_SECRET"));
}

export async function signRefreshToken(payload: Omit<JwtPayload, "type">) {
  const now = Math.floor(Date.now() / 1000);
  return await new SignJWT({ ...payload, type: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt(now)
    .setExpirationTime(now + REFRESH_TOKEN_TTL_SECONDS)
    .sign(getSecret("JWT_REFRESH_SECRET"));
}

export async function verifyToken(token: string, type: "access" | "refresh") {
  const secret =
    type === "access"
      ? getSecret("JWT_ACCESS_SECRET")
      : getSecret("JWT_REFRESH_SECRET");
  const { payload } = await jwtVerify<JwtPayload>(token, secret);
  if (payload.type !== type) {
    throw new Error("Invalid token type");
  }

  return payload;
}
