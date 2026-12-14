import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  isValidAdminSession,
} from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const authenticated = await isValidAdminSession(
    request.cookies.get(ADMIN_SESSION_COOKIE)?.value
  );
  return NextResponse.json(
    { authenticated },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
