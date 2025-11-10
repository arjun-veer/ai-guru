import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // For now, allow all requests
  // Will implement proper auth check when credentials are added
  return NextResponse.next();
}

// Protect these routes
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/subjects/:path*',
    '/progress/:path*',
    '/settings/:path*',
    '/onboarding/:path*',
  ],
};
