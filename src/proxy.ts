import { NextResponse, type NextRequest } from 'next/server';
import { ROLE_HOME, ROLE_LOGIN } from '@/constants/access.constants';
import { SESSION_COOKIE } from '@/constants/auth.constants';
import { authServerApi } from '@/lib/api/auth-server.api';
import { getLoginPageRole, getRequiredRole } from '@/lib/route-access.utils';

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const goTo = (path: string) => NextResponse.redirect(new URL(path, req.url));

  const requiredRole = getRequiredRole(pathname);
  if (!req.cookies.has(SESSION_COOKIE)) return requiredRole ? goTo(ROLE_LOGIN[requiredRole]) : NextResponse.next();

  const loginPageRole = getLoginPageRole(pathname);
  if (loginPageRole) {
    const role = await authServerApi.me(req.headers).then(
      ({ user }) => user.role,
      () => null,
    );
    if (role === loginPageRole) return goTo(ROLE_HOME[loginPageRole]);
  }

  return NextResponse.next();
}

export const config = { matcher: ['/login', '/home/:path*', '/account/:path*', '/business/:path*', '/admin/:path*'] };
