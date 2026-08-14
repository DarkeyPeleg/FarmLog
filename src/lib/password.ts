import { compare, hash } from "bcryptjs";

export function hashPassword(password: string) {
  return hash(password, 12);
}

export function verifyPassword(password: string, passwordHash: string) {
  return compare(password, passwordHash);
}

export function asCredentialString(value: unknown) {
  return typeof value === "string" ? value : "";
}
