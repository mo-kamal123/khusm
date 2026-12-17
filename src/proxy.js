import { NextResponse } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const locale = pathname.split("/")[1];
  if (isLocale(locale)) {
    const response = NextResponse.next();
    response.cookies.set("khusm-locale", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return response;
  }

  const saved = request.cookies.get("khusm-locale")?.value;
  const target = isLocale(saved) ? saved : defaultLocale;
  const url = request.nextUrl.clone();
  url.pathname = `/${target}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/", "/en/:path*", "/ar/:path*", "/motion", "/design-system"] };
