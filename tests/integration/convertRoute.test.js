const request = require("supertest");
const app = require("../../src/app");

test("GET /api/hex-to-rgb", async () => {
  const response = await request(app)
    .get("/api/hex-to-rgb")
    .query({ hex: "#000000" });

  expect(response.statusCode).toBe(200);
  expect(response.body.rgb).toEqual({ r: 0, g: 0, b: 0 });
});
