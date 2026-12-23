import { NextResponse, type NextRequest } from "next/server";
import { postBySlug } from "@/data/blogs";
import { carBySlug } from "@/data/cars";

/**
 * Unknown car and blog addresses would stream a page shell with status 200 before notFound() runs.
 * Sending them to an unmatched path returns a real 404 status, as search engines expect.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known = section === "cars" ? carBySlug(slug) : postBySlug(slug);
  return known ? NextResponse.next() : NextResponse.rewrite(new URL("/page-not-found", request.url));
}

export const config = { matcher: ["/cars/:slug", "/blogs/:slug"] };
