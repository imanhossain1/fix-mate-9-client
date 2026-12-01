
import { NextResponse } from "next/server";

export function proxy(request) {
  const pathname = request.nextUrl.pathname;

  // BetterAuth session cookie
  const token =
    request.cookies.get("better-auth.session_token") ||
    request.cookies.get("__Secure-better-auth.session_token");

  console.log("Proxy checking:", pathname);
  console.log("Session cookie:", !!token);

  // Login না থাকলে Login page-এ পাঠাবে
  if (!token) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set("callbackUrl", pathname);

    return NextResponse.redirect(loginUrl);
  }

  // Cookie থাকলে Page access করতে দেবে
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/customer/:path*",
    "/dashboard/technician/:path*",
    "/dashboard/admin/:path*",
  ],
};
