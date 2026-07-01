import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// Twilio hits this when a call comes in. Responds with TwiML to greet
// the caller and gather speech input for name + reason for calling.
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const callSid = form.get("CallSid") as string;
  const from = form.get("From") as string;

  await supabaseAdmin.from("calls").insert({
    twilio_call_sid: callSid,
    caller_number: from,
    status: "in_progress",
  });

  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather input="speech" action="/api/voice/gather" method="POST" speechTimeout="auto">
    <Say voice="Polly.Joanna">
      Thank you for calling Bloom Dental. Can I get your name, and the reason for your call today?
    </Say>
  </Gather>
</Response>`;

  return new NextResponse(twiml, { headers: { "Content-Type": "text/xml" } });
}
