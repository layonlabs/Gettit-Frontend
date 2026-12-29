import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, UserRole } from '@/constants/auth.constants';
import { AUTH_PATHS, LANDING_PATHS } from '@/constants/paths.constants';
import { authServerApi } from '@/lib/api/auth-server.api';

export async function proxy(req: NextRequest) {
  if (!req.cookies.has(SESSION_COOKIE)) return NextResponse.next();

  const login = await authServerApi.me(req.headers).catch(() => null);
  const pageRole = req.nextUrl.pathname === AUTH_PATHS.shopLogin ? UserRole.SHOP : UserRole.CUSTOMER;
  return login?.user.role === pageRole ? NextResponse.redirect(new URL(LANDING_PATHS.home, req.url)) : NextResponse.next();
}

export const config = { matcher: ['/login', '/business/login'] };
