import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const sourceFiles = [
  { route: "/", file: "index.html", type: "text/html; charset=utf-8" },
  { route: "/index.html", file: "index.html", type: "text/html; charset=utf-8" },
  { route: "/styles.css", file: "styles.css", type: "text/css; charset=utf-8" },
  { route: "/app.js", file: "app.js", type: "application/javascript; charset=utf-8" }
];

await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, "server"), { recursive: true });
await mkdir(path.join(dist, ".openai"), { recursive: true });

const assets = [];

for (const item of sourceFiles) {
  const body = await readFile(path.join(root, item.file), "utf8");
  assets.push({
    route: item.route,
    type: item.type,
    body
  });
}

const hosting = await readFile(path.join(root, ".openai", "hosting.json"), "utf8");
await writeFile(path.join(dist, ".openai", "hosting.json"), hosting);

const serverSource = `const assets = new Map(${JSON.stringify(
  assets.map((asset) => [asset.route, { type: asset.type, body: asset.body }])
)});

function getAsset(pathname) {
  const normalized = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  return assets.get(normalized) || assets.get("/index.html");
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const asset = getAsset(url.pathname);

    return new Response(asset.body, {
      headers: {
        "content-type": asset.type,
        "cache-control": asset.type.startsWith("text/html") ? "no-cache" : "public, max-age=3600"
      }
    });
  }
};
`;

await writeFile(path.join(dist, "server", "index.js"), serverSource);
console.log("Built site to dist/");
