import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  company?: string;
  phone?: string;
  email?: string;
  machine?: string;
  message?: string;
  type?: string;
  website?: string; // honeypot
};

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (body.website) return NextResponse.json({ ok: true });

  const lead = {
    type: body.type === "amc" ? "amc" : "general",
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    phone: clean(body.phone, 30),
    email: clean(body.email, 160),
    machine: clean(body.machine, 300),
    message: clean(body.message),
    receivedAt: new Date().toISOString(),
  };

  if (!lead.name || !lead.company || !lead.phone || !lead.message) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }

  // Optional: forward to a webhook (Zapier / Make / Google Apps Script / CRM).
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("Enquiry webhook failed", err);
      return NextResponse.json(
        { error: "Could not send your enquiry right now. Please use WhatsApp or call us." },
        { status: 502 },
      );
    }
  } else {
    // No delivery configured: log so leads are not silently lost during setup.
    console.log("[enquiry]", JSON.stringify(lead));
  }

  return NextResponse.json({ ok: true });
}
