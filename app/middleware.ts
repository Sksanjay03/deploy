import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  // Protect resume page
  if (!token && req.nextUrl.pathname.startsWith("/resume")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}
