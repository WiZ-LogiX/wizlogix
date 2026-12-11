import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";

function negotiate(request: NextRequest): Locale {
  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookie && isLocale(cookie)) return cookie;

  const header = request.headers.get("accept-language") ?? "";
  const first = header
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase() ?? "")
    .find((tag) => tag.startsWith("ar") || tag.startsWith("en"));

  if (first?.startsWith("ar")) return "ar";
  if (first?.startsWith("en")) return "en";
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = negotiate(request);

  if (pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    return NextResponse.redirect(url);
  }

  const segment = pathname.split("/")[1] ?? "";
  if (!(locales as readonly string[]).includes(segment)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname}`;
    const redirect = NextResponse.redirect(url);
    redirect.cookies.set("NEXT_LOCALE", locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return redirect;
  }

  const diagnostic = pathname.match(/^\/(en|ar)\/diagnostic\/?$/);
  if (diagnostic) {
    const url = request.nextUrl.clone();
    url.pathname = `/${diagnostic[1]}/audit`;
    url.search = "";
    return NextResponse.redirect(url, 308);
  }

  const response = NextResponse.next();
  if (request.cookies.get("NEXT_LOCALE")?.value !== segment) {
    response.cookies.set("NEXT_LOCALE", segment, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon|brand|api|robots|sitemap|icon|opengraph).*)"],
};
