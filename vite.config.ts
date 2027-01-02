import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import { POST } from "./api/talk";

/** Runs api/talk.ts during `npm run dev` and `npm run preview`, the way the host does online. */
function localApi(): Plugin {
  const handle: Connect.NextHandleFunction = async (req, res, next) => {
    if (req.url !== "/api/talk" || req.method !== "POST") return next();
    try {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      const headers = { "x-access-code": String(req.headers["x-access-code"] ?? "") };
      const answer = await POST(new Request("http://localhost/api/talk", { method: "POST", headers, body: Buffer.concat(chunks) }));
      res.writeHead(answer.status, { "Content-Type": "application/json" }).end(await answer.text());
    } catch (e) {
      next(e);
    }
  };
  return {
    name: "local-api",
    configureServer: (s) => void s.middlewares.use(handle),
    configurePreviewServer: (s) => void s.middlewares.use(handle),
  };
}

/** Writes sw.js with the list of files to keep, and news.json for the app to read before it updates. */
function keepOnPhone(): Plugin {
  return {
    name: "keep-on-phone",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const sum = createHash("sha256");
      const files: string[] = [];
      for (const [name, f] of Object.entries(bundle).sort(([a], [b]) => (a < b ? -1 : 1))) {
        sum.update(name).update(f.type === "chunk" ? f.code : f.source);
        files.push(name === "index.html" ? "./" : `./${name}`);
      }
      const source = readFileSync("src/sw.js", "utf8")
        .replace("__VERSION__", sum.digest("hex").slice(0, 12))
        .replace("__FILES__", JSON.stringify(files));
      this.emitFile({ type: "asset", fileName: "sw.js", source });
      this.emitFile({ type: "asset", fileName: "news.json", source: readFileSync("src/content/news.json") });
    },
  };
}

export default defineConfig(({ mode }) => {
  // .env.local holds the key on your own computer. It is never committed or sent to the browser.
  const env = loadEnv(mode, process.cwd(), "");
  for (const name of ["GEMINI_API_KEY", "ACCESS_CODE"]) if (env[name]) process.env[name] = env[name];
  return { plugins: [react(), localApi(), keepOnPhone()] };
});
