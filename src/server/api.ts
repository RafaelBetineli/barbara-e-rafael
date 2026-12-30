function json(data: unknown, status: number, headers: Record<string, string> = {}) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function handleApi(request: Request, env: Env): Promise<Response> {
  if (new URL(request.url).pathname !== "/api/health") {
    return json({ error: "not_found" }, 404);
  }
  if (request.method !== "GET") {
    return json({ error: "method_not_allowed" }, 405, { Allow: "GET" });
  }
  try {
    // Check that both tables are migrated without reading guest records.
    const tables = await env.DB.prepare(
      "SELECT count(*) FROM sqlite_schema WHERE type = 'table' AND name IN ('rsvps', 'messages')",
    ).first<number>("count(*)");
    if (tables === 2) return json({ status: "ok", environment: env.APP_ENV }, 200);
  } catch (error) {
    console.error("D1 health check failed", error);
  }
  return json({ status: "unavailable" }, 503);
}
