import bcrypt from "bcrypt";
import { createHash } from "crypto";

export async function hashPassword(password: string) {
  const rounds = Number(process.env.BCRYPT_ROUNDS ?? 12);
  return bcrypt.hash(password, rounds);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function sha256Hex(input: string) {
  return createHash("sha256").update(input).digest("hex");
}
