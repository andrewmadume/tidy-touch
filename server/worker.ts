interface Env {
  ASSETS: { fetch: (r: Request) => Promise<Response> };
  RESEND_API_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
  TURNSTILE_SECRET_KEY?: string;
  TURNSTILE_SITE_KEY?: string;
  PUBLIC_ORIGIN?: string;
}
export type Enquiry = Record<string, unknown>;
const json = (data: unknown, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
export const configured = (e: Env) =>
  Boolean(
    e.RESEND_API_KEY &&
    e.ENQUIRY_TO &&
    e.ENQUIRY_FROM &&
    e.TURNSTILE_SECRET_KEY &&
    e.TURNSTILE_SITE_KEY &&
    e.PUBLIC_ORIGIN,
  );
export function validate(d: Enquiry, now = new Date()): string | null {
  const text = (k: string) => (typeof d[k] === "string" ? String(d[k]) : "");
  if (!["booking", "contact"].includes(text("kind")))
    return "Invalid enquiry type.";
  if (text("name").trim().length < 2 || text("name").length > 100)
    return "Please enter your full name.";
  const phone = text("phone");
  const digits = phone.replace(/\D/g, "");
  if (
    !/^\+?[0-9 ()-]{7,24}$/.test(phone) ||
    digits.length < 7 ||
    digits.length > 15
  )
    return "Please enter a valid phone number (7–15 digits).";
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text("email")) ||
    text("email").length > 254
  )
    return "Please enter a valid email address.";
  if (d.consent !== true) return "Please provide privacy consent.";
  if (text("message").length > 3000) return "Your message is too long.";
  if (d.kind === "contact" && !text("message").trim())
    return "Please enter a message.";
  if (d.kind === "booking") {
    if (
      !Array.isArray(d.services) ||
      !d.services.length ||
      d.services.length > 50 ||
      d.services.some((s) => typeof s !== "string" || s.length > 150)
    )
      return "Please select valid services.";
    if (
      !["House", "Apartment", "Office", "Other"].includes(text("propertyType"))
    )
      return "Select a property type.";
    if (
      !["Once-off", "Weekly", "Biweekly", "Monthly"].includes(text("frequency"))
    )
      return "Select a service frequency.";
    if (!["Morning", "Afternoon", "Flexible"].includes(text("time")))
      return "Select a preferred time.";
    const date = text("date");
    const parsed = new Date(`${date}T12:00:00Z`);
    const localToday = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Johannesburg",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(parsed.getTime()) ||
      parsed.toISOString().slice(0, 10) !== date ||
      date < localToday
    )
      return "Choose today or a future service date.";
    if (!text("location").trim() || text("location").length > 300)
      return "Please enter your property location.";
    for (const k of ["bedrooms", "bathrooms"])
      if (
        d[k] !== undefined &&
        d[k] !== "" &&
        (!/^\d{1,2}$/.test(text(k)) || Number(d[k]) > 50)
      )
        return "Room counts must be whole numbers from 0 to 50.";
  }
  return null;
}
export async function handle(
  request: Request,
  env: Env,
  send: typeof fetch = fetch,
): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname === "/api/config")
    return request.method === "GET"
      ? json({
          ready: configured(env),
          turnstileSiteKey: env.TURNSTILE_SITE_KEY || "",
        })
      : json({ error: "Method not allowed." }, 405);
  if (url.pathname !== "/api/enquiries") {
    if (url.pathname.startsWith("/api/"))
      return json({ error: "Not found." }, 404);
    return env.ASSETS.fetch(request);
  }
  if (request.method !== "POST")
    return json({ error: "Method not allowed." }, 405);
  if (!configured(env))
    return json(
      {
        error:
          "Online enquiries are not configured yet. No enquiry has been sent.",
      },
      503,
    );
  if (
    request.headers.get("Origin") !== env.PUBLIC_ORIGIN ||
    url.origin !== env.PUBLIC_ORIGIN
  )
    return json({ error: "Request origin not allowed." }, 403);
  if (!request.headers.get("Content-Type")?.startsWith("application/json"))
    return json({ error: "Expected JSON." }, 415);
  // Read at most 16 KiB, even if the request omits Content-Length.
  const reader = request.body?.getReader();
  if (!reader) return json({ error: "Missing enquiry." }, 400);
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > 16384) {
      await reader.cancel();
      return json({ error: "Enquiry is too large." }, 413);
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    bytes.set(c, offset);
    offset += c.length;
  }
  let data: Enquiry;
  try {
    data = JSON.parse(new TextDecoder().decode(bytes));
    if (!data || typeof data !== "object" || Array.isArray(data)) throw Error();
  } catch {
    return json({ error: "Invalid enquiry data." }, 400);
  }
  if (data.website)
    return json({ error: "Unable to accept this enquiry." }, 400);
  const error = validate(data);
  if (error) return json({ error }, 400);
  if (typeof data.token !== "string" || !data.token || data.token.length > 2048)
    return json({ error: "Please complete the spam protection check." }, 400);
  try {
    const verify = await send(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET_KEY!,
          response: data.token,
          remoteip: request.headers.get("CF-Connecting-IP") || "",
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
    const result = (await verify.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    if (
      !verify.ok ||
      !result.success ||
      result.hostname !== url.hostname ||
      result.action !== "enquiry"
    )
      return json(
        { error: "Spam protection could not be verified. Please retry." },
        400,
      );
    const keys = [
      "name",
      "phone",
      "email",
      "services",
      "propertyType",
      "bedrooms",
      "bathrooms",
      "date",
      "time",
      "frequency",
      "location",
      "message",
    ];
    const text = keys
      .filter((k) => data[k] !== undefined)
      .map(
        (k) =>
          `${k}: ${Array.isArray(data[k]) ? (data[k] as string[]).join(", ") : String(data[k])}`,
      )
      .join("\n\n");
    const email = await send("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `enquiry-${await tokenHash(String(data.token))}`,
      },
      body: JSON.stringify({
        from: env.ENQUIRY_FROM,
        to: [env.ENQUIRY_TO],
        reply_to: data.email,
        subject: `TidyTouch ${data.kind === "booking" ? "booking" : "contact"} enquiry`,
        text: `New TidyTouch enquiry. This is not a confirmed appointment.\n\n${text}\n\nPrivacy consent: yes`,
      }),
      signal: AbortSignal.timeout(15000),
    });
    const accepted = (await email.json()) as { id?: string };
    if (!email.ok || !accepted.id)
      return json(
        {
          error:
            "We could not deliver your enquiry. No booking has been confirmed. Please try again later.",
        },
        502,
      );
    return json({
      received: true,
      message:
        "Thank you for your enquiry. Our team will contact you to confirm availability and your booking.",
    });
  } catch {
    return json(
      {
        error:
          "The enquiry service is temporarily unavailable. Please try again later.",
      },
      502,
    );
  }
}
async function tokenHash(value: string) {
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(hash), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
}
export default { fetch: (request: Request, env: Env) => handle(request, env) };
