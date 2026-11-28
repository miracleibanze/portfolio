import { hasAdminSession } from "@/lib/admin-auth";
import { updateContactMessage } from "@/lib/contact";
import {
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: { read?: unknown };
  try {
    body = (await request.json()) as { read?: unknown };
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (typeof body.read !== "boolean") {
    return Response.json({ error: "The read field must be a boolean." }, { status: 400 });
  }

  const { id } = await context.params;
  try {
    if (!(await updateContactMessage(id, { read: body.read }))) {
      return Response.json({ error: "Message not found." }, { status: 404 });
    }
    return Response.json({ updated: true });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "updating a contact message");
      return Response.json(
        { error: "MongoDB is unavailable. The message was not updated." },
        { status: 503 },
      );
    }
    console.error("Failed to update contact message.", error);
    return Response.json(
      { error: "Unable to update the message right now." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    if (!(await updateContactMessage(id, null))) {
      return Response.json({ error: "Message not found." }, { status: 404 });
    }
    return Response.json({ deleted: true });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "deleting a contact message");
      return Response.json(
        { error: "MongoDB is unavailable. The message was not deleted." },
        { status: 503 },
      );
    }
    console.error("Failed to delete contact message.", error);
    return Response.json(
      { error: "Unable to delete the message right now." },
      { status: 500 },
    );
  }
}
