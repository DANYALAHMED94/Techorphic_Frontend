import { NextResponse, type NextRequest } from 'next/server';

// The two-step login of the admin panel needs to know which page is open. Without this it
// redirects forever. The public website is not affected.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.append('x-pathname', request.nextUrl.pathname);
  return response;
}

export const config = { matcher: ['/admin', '/admin/:path*'] };
