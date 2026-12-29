import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AUTH_COOKIE_NAME, verifySessionToken } from '@/lib/auth/jwt';
import { canAccessRoute, getRoleDashboardRoute } from '@/lib/auth/roles';

export async function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;

    // Enforce canonical host (https://truglow.co.in) and HTTPS in a single permanent redirect in production
    const forwardedHost = request.headers.get('x-forwarded-host');
    const hostHeader = (forwardedHost || request.headers.get('host') || request.nextUrl.host || '')
        .split(',')[0]
        .trim();
    const hostname = hostHeader.split(':')[0].toLowerCase();
    const proto = (request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', ''))
        .split(',')[0]
        .trim()
        .toLowerCase();
    const isWwwTruGlow = hostname === 'www.truglow.co.in';

    if (process.env.NODE_ENV === 'production' && (proto !== 'https' || isWwwTruGlow)) {
        const targetHost = isWwwTruGlow ? 'truglow.co.in' : hostHeader;

        return NextResponse.redirect(
            `https://${targetHost}${pathname}${search}`,
            308
        );
    }

    // Ignore static files, Next.js assets and API routes
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/api') ||
        pathname.includes('.') ||
        pathname === '/favicon.ico'
    ) {
        return NextResponse.next();
    }

    // Get authentication token
    const tokenCookie = request.cookies.get(AUTH_COOKIE_NAME);
    const token = tokenCookie?.value;

    const session = token
        ? await verifySessionToken(token)
        : null;

    // Handle login page
    if (pathname === '/login') {
        // Already logged in → go to role-specific dashboard
        if (session) {
            const targetDashboard = getRoleDashboardRoute(session.role);

            return NextResponse.redirect(
                new URL(targetDashboard, request.url)
            );
        }

        return NextResponse.next();
    }

    // Handle protected dashboard routes
    if (pathname.startsWith('/dashboard')) {
        // Not logged in → redirect to login
        if (!session) {
            const loginUrl = new URL('/login', request.url);

            loginUrl.searchParams.set('redirect', pathname);

            return NextResponse.redirect(loginUrl);
        }

        // Redirect /dashboard/superadmin alias to canonical /dashboard/super-admin
        if (pathname === '/dashboard/superadmin') {
            return NextResponse.redirect(
                new URL('/dashboard/super-admin', request.url)
            );
        }

        // /dashboard → redirect to role-specific dashboard
        if (pathname === '/dashboard') {
            const targetDashboard = getRoleDashboardRoute(session.role);

            return NextResponse.redirect(
                new URL(targetDashboard, request.url)
            );
        }

        // Enforce server-side role authorization for specific dashboard subroutes
        if (!canAccessRoute(session.role, pathname)) {
            const targetDashboard = getRoleDashboardRoute(session.role);

            return NextResponse.redirect(
                new URL(targetDashboard, request.url)
            );
        }

        return NextResponse.next();
    }

    // All other pages are public
    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};