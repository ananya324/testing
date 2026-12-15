const request = require("supertest");
const app = require("./app");

describe("API tests", () => {
  test("GET / returns hello message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Hello from auto deploy!");
  });

  test("GET /health returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
  test("GET /about returns version", async () => {
    const res = await request(app).get("/about");
    expect(res.body.name).toBe("ci-cd-practice");
    expect(res.body.version).toBe("1.0.0");
  });
  test("GET /untested returns secret", async () => {
    const res = await request(app).get("/untested");
    expect(res.statusCode).toBe(200);
    expect(res.body.secret).toBe("no test for me");
  });
});