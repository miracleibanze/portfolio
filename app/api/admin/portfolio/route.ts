import { hasAdminSession } from "@/lib/admin-auth";
import {
  getAdminData,
  isPortfolioData,
  savePortfolioData,
  type PortfolioData,
} from "@/lib/contact";
import {
  isDatabaseUnavailableError,
  logDatabaseError,
} from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }
  return Response.json(await getAdminData());
}

export async function PUT(request: Request) {
  if (!(await hasAdminSession())) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const portfolio =
    typeof body === "object" && body !== null && !Array.isArray(body)
      ? (body as Record<string, unknown>).portfolio
      : undefined;
  if (!isPortfolioData(portfolio)) {
    return Response.json({ error: "Portfolio data is invalid." }, { status: 400 });
  }

  const validPortfolio: PortfolioData = portfolio;
  try {
    await savePortfolioData(validPortfolio);
    return Response.json({ portfolio: validPortfolio });
  } catch (error) {
    if (isDatabaseUnavailableError(error)) {
      logDatabaseError(error, "saving portfolio data");
      return Response.json(
        { error: "MongoDB is unavailable. Your changes were not saved." },
        { status: 503 },
      );
    }
    console.error("Failed to save portfolio data.", error);
    return Response.json(
      { error: "Unable to save portfolio changes right now." },
      { status: 500 },
    );
  }
}
