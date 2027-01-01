import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AUTH_COOKIE_NAME, verifySessionToken } from '@/lib/auth/jwt';
import { canAccessRoute, getRoleDashboardRoute } from '@/lib/auth/roles';

function extractHostname(hostValue: string): string {
    const normalized = hostValue.trim().toLowerCase();
    if (!normalized) return '';
    if (normalized.startsWith('[')) {
        const closingBracket = normalized.indexOf(']');
        return closingBracket !== -1 ? normalized.slice(0, closingBracket + 1) : normalized;
    }
    if ((normalized.match(/:/g)?.length ?? 0) > 1) {
        return normalized;
    }
    return normalized.split(':')[0];
}

export async function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    // Enforce HTTPS only when forwarded explicitly over plain HTTP on non-local hosts.
    // Canonical hostname routing (www.truglow.co.in -> truglow.co.in) is managed by Vercel domain settings.
    const hostHeader = (
        request.headers.get('x-forwarded-host') ||
        request.headers.get('host') ||
        request.nextUrl.host ||
        ''
    )
        .split(',')[0]
        .trim();
    const hostname = extractHostname(hostHeader);
    const isLocalHost =
        hostname === 'localhost' ||
        hostname.endsWith('.localhost') ||
        hostname === '127.0.0.1' ||
        hostname === '[::1]' ||
        hostname === '::1' ||
        hostname === '[::ffff:127.0.0.1]' ||
        hostname === '::ffff:127.0.0.1' ||
        hostname === '0.0.0.0';
    const protoHeader = request.headers.get('x-forwarded-proto');
    const proto = (protoHeader || request.nextUrl.protocol.replace(':', ''))
        .split(',')[0]
        .trim()
        .toLowerCase();
    if (process.env.NODE_ENV === 'production' && !isLocalHost && proto === 'http' && hostHeader) {
        const redirectHost = hostHeader.replace(/:(80|443)$/i, '');
        return NextResponse.redirect(
            `https://${redirectHost}${pathname}${search}`,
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