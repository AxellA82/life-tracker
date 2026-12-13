-- Better Auth tables (https://www.better-auth.com), not designed by this project.
--
-- Copied from the SQL Better Auth 1.7's own migration generator outputs for
-- email + password login with database sessions (see src/lib/auth.ts). Its code
-- reads and writes these exact tables and columns, so don't rename or drop any,
-- even ones that look unused. If a Better Auth upgrade or plugin needs schema
-- changes, add them in a new migration.
--
-- What each table is for:
--   "user"        one row per account: name, email (the login), optional image.
--   session       one row per logged-in browser: random token, expiry, and the
--                 IP address and user agent of the login. Deleted on logout.
--   account       how a user logs in. For email + password: providerId
--                 'credential' and a scrypt hash in `password` (never the
--                 password itself). The token columns are for OAuth providers
--                 (e.g. Google) and stay empty until one is added.
--   verification  short-lived tokens for email verification and password reset.
--                 Unused while those features are off.
--
-- Feature tables reference users with
-- `user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE`.

CREATE TABLE "user" (
  "id"            text PRIMARY KEY,
  "name"          text NOT NULL,
  "email"         text NOT NULL UNIQUE,
  "emailVerified" boolean NOT NULL,
  "image"         text,
  "createdAt"     timestamptz NOT NULL DEFAULT now(),
  "updatedAt"     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE "session" (
  "id"        text PRIMARY KEY,
  "expiresAt" timestamptz NOT NULL,
  "token"     text NOT NULL UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL,
  "ipAddress" text,
  "userAgent" text,
  "userId"    text NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE
);
CREATE INDEX "session_userId_idx" ON "session" ("userId");

CREATE TABLE "account" (
  "id"                    text PRIMARY KEY,
  "accountId"             text NOT NULL,
  "providerId"            text NOT NULL,
  "userId"                text NOT NULL REFERENCES "user" ("id") ON DELETE CASCADE,
  "accessToken"           text,
  "refreshToken"          text,
  "idToken"               text,
  "accessTokenExpiresAt"  timestamptz,
  "refreshTokenExpiresAt" timestamptz,
  "scope"                 text,
  "password"              text,
  "createdAt"             timestamptz NOT NULL DEFAULT now(),
  "updatedAt"             timestamptz NOT NULL
);
CREATE INDEX "account_userId_idx" ON "account" ("userId");

CREATE TABLE "verification" (
  "id"         text PRIMARY KEY,
  "identifier" text NOT NULL,
  "value"      text NOT NULL,
  "expiresAt"  timestamptz NOT NULL,
  "createdAt"  timestamptz NOT NULL DEFAULT now(),
  "updatedAt"  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX "verification_identifier_idx" ON "verification" ("identifier");
