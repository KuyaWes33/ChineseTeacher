import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Connect, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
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

// `vite build --mode page` makes one self-contained HTML file, handy for sharing a preview.
export default defineConfig(({ mode }) => {
  // .env.local holds the key on your own computer. It is never committed or sent to the browser.
  const env = loadEnv(mode, process.cwd(), "");
  for (const name of ["GEMINI_API_KEY", "ACCESS_CODE"]) if (env[name]) process.env[name] = env[name];
  return {
    base: "./",
    plugins: [react(), localApi(), ...(mode === "page" ? [viteSingleFile()] : [])],
    build: { outDir: mode === "page" ? "dist-page" : "dist" },
  };
});
