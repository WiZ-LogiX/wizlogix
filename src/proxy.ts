import { NextResponse, type NextRequest } from "next/server";
import { locales } from "@/i18n/config";
import { negotiateLocale } from "@/i18n/negotiate";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = negotiateLocale(
    request.cookies.get("NEXT_LOCALE")?.value,
    request.headers.get("accept-language"),
  );

  // `/` belongs to src/app/page.tsx, which performs the locale redirect itself.
  const segment = pathname.split("/").filter(Boolean)[0] ?? "";
  if (segment === "diagnostic") {
    // The bare path has no locale to preserve: the retired route lands on the
    // default-locale audit page in one hop.
    const url = request.nextUrl.clone();
    url.pathname = "/en/audit";
    url.search = "";
    return NextResponse.redirect(url, 308);
  }
  if (!(locales as readonly string[]).includes(segment)) {
    if (segment === "") return NextResponse.next();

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

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-wz-locale", segment);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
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
