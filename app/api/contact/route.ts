import { saveContactMessage } from "@/lib/contact";
import {
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return Response.json({ error: "Request body must be an object." }, { status: 400 });
  }

  const submission = body as Record<string, unknown>;
  const name = typeof submission.name === "string" ? submission.name.trim() : "";
  const email = typeof submission.email === "string" ? submission.email.trim() : "";
  const phone = typeof submission.phone === "string" ? submission.phone.trim() : "";
  const message =
    typeof submission.message === "string" ? submission.message.trim() : "";

  if (
    !name ||
    name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    phone.length > 40 ||
    message.length < 5 ||
    message.length > 5000
  ) {
    return Response.json(
      { error: "Please provide a name, valid email, and a message of 5–5000 characters." },
      { status: 400 },
    );
  }

  try {
    const savedMessage = await saveContactMessage({ name, email, phone, message });
    return Response.json(
      { message: "Your message has been received.", id: savedMessage.id },
      { status: 201 },
    );
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "saving a contact submission");
      return Response.json(
        {
          error:
            "The message form is temporarily unavailable. Please contact me using one of the links beside the form.",
        },
        { status: 503 },
      );
    }
    console.error("Failed to save contact submission.", error);
    return Response.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 500 },
    );
  }
}
