import { isSafeAdminMutation } from '@/lib/adminRequestSecurity';
import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_SECONDS,
  createAdminSessionToken,
  isAdminRequest,
  secretsMatch,
} from "@/lib/adminAuth";

async function getAdminPassword() {
  if (process.env.ADMIN_PASSWORD && !process.env.ADMIN_PASSWORD.startsWith("choose_")) {
    return process.env.ADMIN_PASSWORD;
  }

  // A visitor's storefront-unlock password is never an administrator credential.
  return "";
}

const attempts = new Map<string, { count: number; until: number }>();

export async function GET(request: Request) {
  return NextResponse.json({ authenticated: isAdminRequest(request) });
}

export async function POST(request: Request) {
  if (!isSafeAdminMutation(request)) return NextResponse.json({ error: "Request origin rejected" }, { status: 403, headers: { "Cache-Control": "no-store" } });
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
  const current = attempts.get(ip);
  if (current && current.count >= 8) return NextResponse.json({ error: 'Too many attempts. Please wait.' }, { status: 429, headers: { 'Retry-After': String(Math.ceil((current.until - now) / 1000)), 'Cache-Control': 'no-store' } });
  if (!current && attempts.size >= 5000) return NextResponse.json({ error: 'Please try again shortly.' }, { status: 429 });
  const body = await request.json().catch(() => ({}));
  const password = typeof body.password === "string" ? body.password : "";
  const expectedPassword = await getAdminPassword();

  if (!expectedPassword) {
    return NextResponse.json(
      { error: "ADMIN_PASSWORD is not configured" },
      { status: 503 }
    );
  }

  if (!password || !secretsMatch(password, expectedPassword)) {
    attempts.set(ip, { count: (current?.count || 0) + 1, until: current?.until || now + 900000 });
    return NextResponse.json({ error: "Invalid access code" }, { status: 401 });
  }

  const token = createAdminSessionToken();
  if (!token) {
    return NextResponse.json(
      { error: "Admin session secret is not configured" },
      { status: 500 }
    );
  }

  const response = NextResponse.json({ authenticated: true });
  attempts.delete(ip);
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_SECONDS,
  });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
