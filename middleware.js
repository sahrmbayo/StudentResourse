import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware({
  publicRoutes: ["/", "/apply", "/student/resources", "/api/resources(.*)", "/about", "/officers"],
  afterAuth: ({ userId, isPublicRoute }) => {
    if (!userId && !isPublicRoute) {
      return NextResponse.redirect("/sign-in");
    }
  },
});

export const config = { matcher: ["/((?!.*\\..*|_next).*)"] };