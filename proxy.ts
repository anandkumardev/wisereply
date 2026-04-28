import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function proxy(req: NextRequest) {
  // Must create a mutable response that also forwards request cookies
  let supabaseResponse = NextResponse.next({ request: req });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // write to request (so supabase client sees them)
          cookiesToSet.forEach(({ name, value }) =>
            req.cookies.set(name, value),
          );
          // rebuild response with updated request
          supabaseResponse = NextResponse.next({ request: req });
          // write to response (so browser receives them)
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // IMPORTANT: Do not add any logic between createServerClient and getUser()
  // A stale session triggers setAll above — that's the refresh mechanism
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthPage =
    req.nextUrl.pathname === "/login" || req.nextUrl.pathname === "/signup";

  const protectedRoutes = ["/dashboard", "/subscription", "/account", "/saved"];
  const isProtected = protectedRoutes.some((route) =>
    req.nextUrl.pathname.startsWith(route),
  );

  if (!user && isProtected) {
    const redirectUrl = new URL("/login", req.url);
    // Preserve intended destination for post-login redirect
    redirectUrl.searchParams.set("next", req.nextUrl.pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (user && isAuthPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // IMPORTANT: Return supabaseResponse (not a new NextResponse)
  // so the refreshed session cookies are forwarded to the browser
  return supabaseResponse;
}

export const config = {
  matcher: [
    // Include auth pages so the "already logged in" redirect works
    "/login",
    "/signup",
    "/dashboard/:path*",
    "/subscription/:path*",
    "/account/:path*",
    "/saved/:path*",
    // Exclude static assets and Next internals
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
