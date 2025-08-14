// middleware.js
import { NextResponse } from 'next/server';

const PUBLIC_FILE = /\.(.*)$/; // Regex to match all static files

// A simple function to check if a user is authenticated
// In a real application, you would check for a JWT token, session, or cookie.
function isAuthenticated(request) {
  // Replace this with your actual authentication logic.
  // For this example, we'll pretend the user is authenticated
  // if a specific cookie exists.a
  const token = request.cookies.get('auth_token');
  return !!token; // Returns true if the token exists, false otherwise
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Skip middleware for static files and the root page itself
  if (pathname.startsWith('/_next') || pathname.startsWith('/static') || pathname.match(PUBLIC_FILE)) {
    return NextResponse.next();
  }

  const isAuthPage = pathname.startsWith('/auth');
  const isProtectedPage = pathname.startsWith('/protected');

  const authenticated = isAuthenticated(request);

  // Case 1: An unauthenticated user tries to access a protected page
  if (!authenticated && isProtectedPage) {
    // Redirect them to the login page
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('from', pathname); // Add a 'from' query parameter to redirect back later
    return NextResponse.redirect(loginUrl);
  }

  // Case 2: An authenticated user tries to access an auth page (e.g., login, register)
  if (authenticated && isAuthPage) {
    // Redirect them to the dashboard instead
    return NextResponse.redirect(new URL('/protected/dashboard', request.url));
  }

  // Case 3: The user has a valid path and is correctly authenticated
  return NextResponse.next();
}

// The 'matcher' config defines which paths the middleware should run on.
// We are excluding specific paths to avoid performance issues and infinite loops.
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|login|register).*)',
  ],
};
