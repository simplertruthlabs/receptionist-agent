import { NextRequest, NextResponse } from "next/server";

// Twilio SMS delivery status callback (delivered/failed/etc).
export async function POST(req: NextRequest) {
  const form = await req.formData();
  console.log("SMS status:", form.get("MessageSid"), form.get("MessageStatus"));
  return NextResponse.json({ ok: true });
}
