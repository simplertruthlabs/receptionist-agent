import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { sendConfirmationSms } from "@/lib/twilio";

// Handles the caller's spoken response, classifies emergency vs routine,
// and books/logs accordingly. Placeholder logic — replace with real
// NLU/booking-calendar integration.
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const callSid = form.get("CallSid") as string;
  const from = form.get("From") as string;
  const speechResult = (form.get("SpeechResult") as string) || "";

  const isEmergency = /emergency|severe pain|swelling|bleeding/i.test(speechResult);

  await supabaseAdmin
    .from("calls")
    .update({ reason: speechResult, is_emergency: isEmergency, status: "completed" })
    .eq("twilio_call_sid", callSid);

  const { data: call } = await supabaseAdmin
    .from("calls")
    .select("id")
    .eq("twilio_call_sid", callSid)
    .single();

  await supabaseAdmin.from("appointments").insert({
    call_id: call?.id,
    patient_name: "Unknown", // TODO: extract from speech via NLU
    patient_phone: from,
    reason: speechResult,
    status: isEmergency ? "callback_requested" : "pending",
  });

  const sms = await sendConfirmationSms(
    from,
    isEmergency
      ? "Bloom Dental: We've received your emergency call and will call you back shortly."
      : "Bloom Dental: Thanks for calling! We've logged your request and will confirm your appointment time soon."
  );

  await supabaseAdmin
    .from("appointments")
    .update({ sms_confirmation_sid: sms.sid })
    .eq("call_id", call?.id);

  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">${
    isEmergency
      ? "This sounds urgent. We are notifying our on-call team and will call you back as soon as possible."
      : "Thank you. We will text you shortly to confirm your appointment. Have a great day!"
  }</Say>
</Response>`;

  return new NextResponse(twiml, { headers: { "Content-Type": "text/xml" } });
}
