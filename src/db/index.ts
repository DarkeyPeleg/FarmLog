import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle, type NeonHttpDatabase } from "drizzle-orm/neon-http";
import * as schema from "./schema";

neonConfig.fetchFunction = async (input: RequestInfo | URL, init?: RequestInit) => {
  let lastError: unknown;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      return await fetch(input, { ...init, cache: "no-store" });
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 400 * 2 ** attempt));
    }
  }
  throw lastError;
};

function connectionUrl() {
  const raw = process.env.DATABASE_URL;
  if (!raw) {
    throw new Error("DATABASE_URL is not set");
  }
  const url = new URL(raw);
  url.searchParams.delete("channel_binding");
  return url.toString();
}

type Database = NeonHttpDatabase<typeof schema>;

const globalForDb = globalThis as typeof globalThis & {
  farmlogDb?: Database;
};

function getDb(): Database {
  if (!globalForDb.farmlogDb) {
    globalForDb.farmlogDb = drizzle(neon(connectionUrl()), { schema });
  }
  return globalForDb.farmlogDb;
}

export const db: Database = new Proxy({} as Database, {
  get(_target, prop, receiver) {
    return Reflect.get(getDb(), prop, receiver);
  },
});
