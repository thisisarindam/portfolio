import { NextRequest } from "next/server";
import { db } from "@/db";
import { contacts } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return Response.json(
        { ok: false, message: "Name, email and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { ok: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await db
      .insert(contacts)
      .values({ name, email, message })
      .returning({ id: contacts.id });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact submission error:", err);
    return Response.json({ ok: false, message: "Something went wrong." }, { status: 500 });
  }
}
