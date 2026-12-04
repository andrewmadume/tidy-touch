import { test } from "node:test";
import assert from "node:assert/strict";
import { handle, validate } from "../server/worker";
const now = new Date("2026-12-04T10:00:00Z");
const valid = {
  kind: "booking",
  name: "Test Person",
  phone: "+27 82 123 4567",
  email: "test@example.com",
  consent: true,
  services: ["House Cleaning"],
  propertyType: "House",
  frequency: "Once-off",
  time: "Morning",
  date: "2027-01-10",
  location: "Test location",
  bedrooms: "2",
  bathrooms: "1",
  token: "valid-token",
  message: "Test only",
};
const env = {
  ASSETS: { fetch: async () => new Response("asset") },
  PUBLIC_ORIGIN: "https://test.example",
  RESEND_API_KEY: "test",
  ENQUIRY_TO: "owner@example.com",
  ENQUIRY_FROM: "website@example.com",
  TURNSTILE_SECRET_KEY: "test",
  TURNSTILE_SITE_KEY: "test",
};
const req = (d: unknown = valid, origin = "https://test.example") =>
  new Request("https://test.example/api/enquiries", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json" },
    body: JSON.stringify(d),
  });
test("valid booking and contact inputs pass", () => {
  assert.equal(validate(valid, now), null);
  assert.equal(
    validate(
      { ...valid, kind: "contact", services: [], message: "Hello" },
      now,
    ),
    null,
  );
});
test("validation rejects missing consent, invalid phone/email, past and impossible dates, invalid room counts", () => {
  for (const change of [
    { consent: false },
    { phone: "123" },
    { email: "invalid" },
    { date: "2026-12-03" },
    { date: "2027-02-30" },
    { bedrooms: "-1" },
    { services: [] },
    { location: "" },
  ])
    assert.ok(validate({ ...valid, ...change }, now));
});
test("forms fail closed without credentials", async () => {
  assert.equal((await handle(req(), { ASSETS: env.ASSETS })).status, 503);
});
test("cross-origin requests rejected", async () =>
  assert.equal(
    (await handle(req(valid, "https://bad.example"), env)).status,
    403,
  ));
test("honeypot and oversized body rejected without external calls", async () => {
  assert.equal(
    (await handle(req({ ...valid, website: "spam" }), env)).status,
    400,
  );
  assert.equal(
    (await handle(req({ ...valid, message: "x".repeat(17000) }), env)).status,
    413,
  );
});
test("Turnstile checks action and hostname", async () => {
  const fake = (async () =>
    Response.json({
      success: true,
      hostname: "wrong.example",
      action: "enquiry",
    })) as typeof fetch;
  assert.equal((await handle(req(), env, fake)).status, 400);
});
test("failed email never reports success", async () => {
  let calls = 0;
  const fake = (async () =>
    ++calls === 1
      ? Response.json({
          success: true,
          hostname: "test.example",
          action: "enquiry",
        })
      : Response.json({ error: "Failed" }, { status: 500 })) as typeof fetch;
  const response = await handle(req(), env, fake);
  assert.equal(response.status, 502);
  assert.equal((await response.json()).received, undefined);
});
test("successful enquiry only after verified spam protection and accepted email", async () => {
  let calls = 0;
  const fake = (async (url: unknown, opts: RequestInit) => {
    calls++;
    if (calls === 1)
      return Response.json({
        success: true,
        hostname: "test.example",
        action: "enquiry",
      });
    assert.equal(url, "https://api.resend.com/emails");
    const email = JSON.parse(opts.body as string);
    assert.equal(email.reply_to, valid.email);
    assert.ok(email.text.includes("Privacy consent: yes"));
    return Response.json({ id: "accepted-email" });
  }) as typeof fetch;
  const response = await handle(req(), env, fake);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).received, true);
  assert.equal(calls, 2);
});
test("provider network failure returns an honest error", async () => {
  const fake = (async () => {
    throw Error("network");
  }) as typeof fetch;
  assert.equal((await handle(req(), env, fake)).status, 502);
});
test("public config does not expose secrets", async () => {
  const r = await handle(new Request("https://test.example/api/config"), env);
  const text = await r.text();
  assert.ok(!text.includes("RESEND"));
  assert.ok(!text.includes("SECRET"));
  assert.ok(text.includes('"ready":true'));
});
