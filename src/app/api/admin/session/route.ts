import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  getAdminAuthConfig,
  getServerAdminSession,
  signAdminSession,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function GET() {
  const config = getAdminAuthConfig();
  const session = await getServerAdminSession();

  return NextResponse.json({
    authenticated: Boolean(session),
    mode: config.mode,
    isProductionAuthConfigured: config.isProductionAuthConfigured,
  });
}

export async function POST(request: Request) {
  const config = getAdminAuthConfig();

  if (config.isProductionAuthConfigured) {
    let body: { password?: string } = {};
    try {
      body = (await request.json()) as { password?: string };
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (!body.password || !verifyAdminPassword(body.password)) {
      return NextResponse.json(
        { error: "Invalid credentials." },
        { status: 401 }
      );
    }
  }

  const token = signAdminSession(config.mode);
  const response = NextResponse.json({
    authenticated: true,
    mode: config.mode,
  });

  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.delete(ADMIN_SESSION_COOKIE);
  return response;
}
