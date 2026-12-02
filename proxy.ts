import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";
import { auth } from "./src/lib/better-auth/auth";
import { hasPermission } from "./src/lib/permissions";

export async function proxy(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        return NextResponse.redirect(new URL('/auth', request.url));
    }

    if (!hasPermission(session.user.role, request.nextUrl.pathname)) {
        if (request.nextUrl.pathname === '/home') {
            return NextResponse.redirect(new URL('/auth', request.url));
        }

        return NextResponse.redirect(new URL('/home', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/", "/home/:path*", "/admin/:path*"]
};
