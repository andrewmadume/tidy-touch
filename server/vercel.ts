import { env } from "node:process";
import { handle } from "./worker.js";

// The same validated enquiry pipeline is shared by Cloudflare and Vercel.
export default {
  fetch(request: Request) {
    return handle(request, {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
      RESEND_API_KEY: env.RESEND_API_KEY,
      ENQUIRY_TO: env.ENQUIRY_TO,
      ENQUIRY_FROM: env.ENQUIRY_FROM,
      TURNSTILE_SECRET_KEY: env.TURNSTILE_SECRET_KEY,
      TURNSTILE_SITE_KEY: env.TURNSTILE_SITE_KEY,
      PUBLIC_ORIGIN: env.PUBLIC_ORIGIN,
    });
  },
};
