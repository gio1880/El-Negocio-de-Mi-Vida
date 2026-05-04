import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../server/app.js";

describe("api basics", () => {
  const app = createApp();

  it("reports health", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true });
  });

  it("protects private routes", async () => {
    const response = await request(app).get("/api/me");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Authentication required.");
  });
});
