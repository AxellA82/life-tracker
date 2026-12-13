import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getPool } from "./db";

// Reads BETTER_AUTH_SECRET and BETTER_AUTH_URL from the environment.
export const auth = betterAuth({
  database: getPool(),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  // Lets Server Actions set the session cookie; must be the last plugin.
  plugins: [nextCookies()],
});

export type CurrentUser = { id: string; name: string; email: string };

/**
 * The logged-in user, or a redirect to /login. Every query and action calls this
 * and filters by `user.id`. Reads request headers, so callers must sit inside
 * `<Suspense>`. Cached per request, so calling it several times costs one lookup.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const { id, name, email } = session.user;
  return { id, name, email };
});
