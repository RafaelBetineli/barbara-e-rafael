import start from "@tanstack/react-start/server-entry";
import { renderErrorPage } from "./lib/error-page";
import { handleApi } from "./server/api";

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/api" || path.startsWith("/api/")) {
      return handleApi(request, env);
    }
    try {
      return await start.fetch(request);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
} satisfies ExportedHandler<Env>;
