import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    brand: "LUMIERE",
    timestamp: new Date().toISOString()
  });
}
