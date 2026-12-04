// Portable preview adapter for the Worker API and built assets. No email mocks.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { handle } from "../server/worker";
const root = resolve("dist");
const mime: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript",
  ".css": "text/css",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
async function assets(request: Request) {
  let file = resolve(
    root,
    `.${decodeURIComponent(new URL(request.url).pathname)}`,
  );
  if (
    !file.startsWith(root + "\\") &&
    !file.startsWith(root + "/") &&
    file !== root
  )
    return new Response("Forbidden", { status: 403 });
  try {
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const data = await readFile(file);
    return new Response(data, {
      headers: {
        "Content-Type": mime[extname(file)] || "application/octet-stream",
      },
    });
  } catch {
    return new Response(await readFile(resolve(root, "404.html")), {
      status: 404,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
}
createServer(async (incoming, outgoing) => {
  try {
    const body: Buffer[] = [];
    let size = 0;
    for await (const chunk of incoming) {
      size += chunk.length;
      if (size > 16384) {
        outgoing.writeHead(413);
        outgoing.end("Request too large");
        return;
      }
      body.push(chunk);
    }
    const headers = new Headers();
    for (const [key, value] of Object.entries(incoming.headers))
      if (value)
        headers.set(key, Array.isArray(value) ? value.join(",") : value);
    const request = new Request(`http://127.0.0.1:8787${incoming.url}`, {
      method: incoming.method,
      headers,
      ...(body.length ? { body: Buffer.concat(body) } : {}),
    });
    const response = await handle(request, { ASSETS: { fetch: assets } });
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    outgoing.writeHead(500);
    outgoing.end("Preview error");
  }
}).listen(8787, "127.0.0.1", () =>
  console.log("Local production preview: http://127.0.0.1:8787"),
);
