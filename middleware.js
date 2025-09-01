import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware({
  publicRoutes: ["/", "/apply"],
  afterAuth: ({ userId, orgRole, isPublicRoute, nextUrl }) => {
    if (!userId && !isPublicRoute) {
      return NextResponse.redirect("/sign-in");
    }
    if (userId && nextUrl.pathname.startsWith("/admin") && orgRole !== "idcard_admin") {
      return NextResponse.redirect("/apply");
    }
  },
});

export const config = { matcher: ["/((?!.*\\..*|_next).*)"] };