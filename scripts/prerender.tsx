import React from "react";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { renderToString } from "react-dom/server";
import { App } from "../src/App";
import { metadata, routes } from "../src/config";
const template = await readFile("dist/index.html", "utf8");
const origin = process.env.SITE_URL?.replace(/\/$/, "");
if (origin && new URL(origin).protocol !== "https:")
  throw Error("SITE_URL must be HTTPS");
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const path of [...routes, "/404"]) {
  const [title, description] = metadata[path] || [
    "Page not found",
    "Return to TidyTouch house cleaning, laundry and ironing.",
  ];
  const url = origin ? `${origin}${path === "/" ? "" : path}` : "";
  const meta = `<meta property="og:type" content="website"/><meta property="og:title" content="${escape(title)} | TidyTouch"/><meta property="og:description" content="${escape(description)}"/>${url ? `<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/><meta property="og:image" content="${origin}/images/living.jpg"/>` : ""}${!origin || path === "/404" ? '<meta name="robots" content="noindex,follow"/>' : ""}`;
  const structured = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TidyTouch",
    description: "House cleaning, laundry and ironing services",
    ...(origin ? { url: origin, logo: `${origin}/favicon.svg` } : {}),
  });
  const html = template
    .replace(
      /<title>.*?<\/title>/,
      `<title>${escape(title)} | TidyTouch</title>`,
    )
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escape(description)}"/>`,
    )
    .replace(
      "</head>",
      `${meta}<script type="application/ld+json">${structured}</script></head>`,
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root">${renderToString(<App path={path} />)}</div>`,
    );
  const file =
    path === "/404"
      ? "dist/404.html"
      : path === "/"
        ? "dist/index.html"
        : `dist${path}/index.html`;
  if (path !== "/404" && path !== "/")
    await mkdir(`dist${path}`, { recursive: true });
  await writeFile(file, html);
}
await writeFile(
  "dist/robots.txt",
  origin
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin ? routes.map((p) => `<url><loc>${origin}${p === "/" ? "" : p}</loc></url>`).join("") : ""}</urlset>`,
);
console.log(
  `Prerendered ${routes.length} pages and custom 404.${origin ? "" : " Set SITE_URL before production deployment to enable indexing and canonical metadata."}`,
);
