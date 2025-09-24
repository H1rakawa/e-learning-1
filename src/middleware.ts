import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const LOCALES = ["en", "vi", "ko"];

export async function middleware(req: NextRequest) {
  function hasLocalePrefix(pathname: string) {
    const parts = pathname.split("/");
    return LOCALES.includes(parts[1]);
  }

  if (
    req.nextUrl.pathname.startsWith("/_next") ||
    req.nextUrl.pathname.includes("/api/") ||
    PUBLIC_FILE.test(req.nextUrl.pathname)
  ) {
    return;
  }

  // check if pathname has locale prefix is "vi" then redirect to path without prefix
  if (req.nextUrl.pathname.startsWith("/vi")) {
    const newPath = req.nextUrl.pathname.slice(3);
    const newUrl = newPath ? new URL(newPath, req.url) : new URL("/", req.url);

    return NextResponse.redirect(newUrl);
  }

  if (!hasLocalePrefix(req.nextUrl.pathname)) {
    const locale = req.cookies.get("LOCALE")?.value || "vi";
    const path = req.nextUrl.pathname.startsWith("/")
      ? req.nextUrl.pathname.slice(1)
      : req.nextUrl.pathname;

    return NextResponse.rewrite(new URL(`/${locale}/${path}`, req.url));
  }

  return NextResponse.next();
}
