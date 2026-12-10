// Minimal static file server for the exported site (used by smoke tests and local preview).
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";

const dir = resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};
// Same-origin only; Next's static export needs inline bootstrap scripts, so 'unsafe-inline' is
// limited to scripts/styles and nothing may be fetched from elsewhere.
const csp =
  "default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; " +
  "img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  let path = normalize(decodeURIComponent(url.pathname)).replace(
    /^(\.\.[/\\])+/,
    "",
  );
  let file = join(dir, path);
  if (existsSync(file) && statSync(file).isDirectory())
    file = join(file, "index.html");
  const ok =
    file.startsWith(dir) && existsSync(file) && statSync(file).isFile();
  if (!ok) file = join(dir, "404.html");
  response.writeHead(ok ? 200 : 404, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
    "content-security-policy": csp,
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
    "cache-control": "no-store",
  });
  response.end(existsSync(file) ? readFileSync(file) : "Not found");
}).listen(port, "127.0.0.1", () =>
  console.log(`serving ${dir} on http://127.0.0.1:${port}`),
);
