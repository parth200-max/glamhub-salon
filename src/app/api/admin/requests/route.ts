import { NextResponse } from "next/server";
import {
  DEMO_APPOINTMENT_REQUESTS,
  type AppointmentRequestStatus,
} from "@/data/admin-demo";
import { getAdminAuthConfig, getServerAdminSession } from "@/lib/admin-auth";

const VALID_STATUSES: AppointmentRequestStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  const config = getAdminAuthConfig();

  if (config.isProductionAuthConfigured) {
    // Production database integration point: replace with authenticated DB query.
    return NextResponse.json({
      mode: "production",
      requests: [],
      notice: "Connect a production database adapter to load live requests.",
    });
  }

  return NextResponse.json({
    mode: "demo",
    requests: DEMO_APPOINTMENT_REQUESTS,
  });
}

export async function PATCH(request: Request) {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401 }
    );
  }

  let body: { id?: string; status?: AppointmentRequestStatus } = {};
  try {
    body = (await request.json()) as {
      id?: string;
      status?: AppointmentRequestStatus;
    };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.id || !body.status || !VALID_STATUSES.includes(body.status)) {
    return NextResponse.json(
      { error: "Valid request id and status are required." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    updated: true,
    mode: session.mode,
    id: body.id,
    status: body.status,
  });
}
