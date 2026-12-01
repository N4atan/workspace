

import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";
import { auth } from "./src/lib/better-auth/auth";


export async function proxy(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        return NextResponse.redirect(new URL('/auth', request.url));
    }

    {/*
    if (request.nextUrl.pathname.startsWith('/admin') && session.user.role != 'admin') {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    */}

    return NextResponse.next();
}

export const config = {
    matcher: ["/", "/home/:path*", "/admin/:path*"]
};