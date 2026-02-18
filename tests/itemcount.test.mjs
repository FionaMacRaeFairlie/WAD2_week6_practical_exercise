import {jest} from "@jest/globals";

await jest.unstable_mockModule("../src/services/db.js", () => ({
  getItemCount: async () => 42
}));

const appModule = await import("../src/app.js");
const app = appModule.default;

import request from "supertest";

test("GET /item-count returns mocked count", async () => {
  const r = await request(app).get("/item-count");
  expect(r.body.count).toBe(42);
});