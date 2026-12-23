import { betterAuth } from "better-auth";
import { bearer } from "better-auth/plugins";
import { tanstackStartCookies } from "better-auth/tanstack-start";
import { Pool } from "pg";
import { PostgresDialect } from "kysely";
import { dbSource, getPglite } from "../db";
import { pgliteDialect } from "./pglite-dialect";

const secret = process.env.BETTER_AUTH_SECRET || "currentx-development-secret-change-me";
const baseURL = process.env.BETTER_AUTH_URL || process.env.VITE_APP_URL || undefined;
const database = dbSource === "neon"
  ? new PostgresDialect({ pool: new Pool({ connectionString: process.env.DATABASE_URL }) })
  : pgliteDialect();

export const auth = betterAuth({
  secret,
  baseURL,
  database,
  emailAndPassword: { enabled: true },
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID || "", clientSecret: process.env.GOOGLE_CLIENT_SECRET || "" },
  },
  plugins: [bearer(), tanstackStartCookies()],
});

export async function readSessionToken() {
  const db = await getPglite();
  const result = await db.query<{ token: string }>("select token from session order by \"createdAt\" desc limit 1");
  return result.rows[0]?.token ?? null;
}
