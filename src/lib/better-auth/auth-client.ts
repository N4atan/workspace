import { inferAdditionalFields, adminClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";
import { ac, roles } from "./roles";

export const authClient = createAuthClient({
    // In production and development, the auth API is served by the same Next.js app.
    baseURL: typeof window !== "undefined"
        ? window.location.origin
        : process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
    plugins: [
        inferAdditionalFields<typeof auth>(),
        adminClient({ ac, roles })
    ],
});
