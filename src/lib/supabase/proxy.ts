import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isFlowerAdmin } from "@/lib/auth";

export async function updateSession(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const pathname = request.nextUrl.pathname;
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isShopRoute = pathname === "/shop" || pathname.startsWith("/shop/");
  const isAboutRoute = pathname === "/about" || pathname.startsWith("/about/");
  const requiresAuthentication = isAdminRoute || isShopRoute || isAboutRoute;

  if (!url || !key) {
    if (!requiresAuthentication) return NextResponse.next({ request });

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
        Object.entries(headers).forEach(([name, value]) => {
          response.headers.set(name, value);
        });
      },
    },
  });

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims && requiresAuthentication) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  if (claims && pathname === "/login") {
    const shopUrl = request.nextUrl.clone();
    shopUrl.pathname = "/shop";
    shopUrl.search = "";
    return NextResponse.redirect(shopUrl);
  }

  if (claims && isAdminRoute) {
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user || !isFlowerAdmin(userData.user)) {
      const shopUrl = request.nextUrl.clone();
      shopUrl.pathname = "/shop";
      shopUrl.search = "";
      return NextResponse.redirect(shopUrl);
    }
  }

  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
