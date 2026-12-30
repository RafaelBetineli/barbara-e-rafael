// @vitest-environment node
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { handleApi } from "@/server/api";

describe("Worker API", () => {
  let db: DatabaseSync;

  beforeEach(() => {
    db = new DatabaseSync(":memory:");
  });
  afterEach(() => db.close());

  function request(path = "/api/health", method = "GET") {
    const env = {
      APP_ENV: "development",
      DB: {
        prepare: (sql: string) => ({
          first: async (field: string) => db.prepare(sql).get()?.[field],
        }),
      },
    } as unknown as Env;
    return handleApi(new Request("http://localhost" + path, { method }), env);
  }

  function migrate() {
    for (const file of readdirSync("migrations")
      .filter((f) => f.endsWith(".sql"))
      .sort()) {
      db.exec(readFileSync("migrations/" + file, "utf8"));
    }
  }

  it("só responde com sucesso depois de aplicar as migrações", async () => {
    expect((await request()).status).toBe(503);
    migrate();
    const result = await request();
    expect(result.status).toBe(200);
    expect(result.headers.get("Cache-Control")).toBe("no-store");
    expect(await result.json()).toEqual({ status: "ok", environment: "development" });
  });

  it("não serve HTML em rotas desconhecidas e limita o método de health", async () => {
    const response = await request("/api/unknown");
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "not_found" });
    const post = await request("/api/health", "POST");
    expect(post.status).toBe(405);
    expect(post.headers.get("Allow")).toBe("GET");
  });

  it("mantém os recados privados e pendentes por padrão", () => {
    migrate();
    db.exec("INSERT INTO messages (id, name, message) VALUES ('1', 'Teste', 'Olá')");
    expect(db.prepare("SELECT message_public, moderation_status FROM messages").get()).toEqual({
      message_public: 0,
      moderation_status: "pending",
    });
  });
});
