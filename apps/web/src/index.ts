import { serve, file } from "bun";
import index from "./index.html";
import { join } from "path";
import { readdirSync, statSync } from "fs";

import api from "../../api/src";
import { appRouter } from "../../api/src/trpc/routers";

import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

const publicDir = join(import.meta.dir, "../public");

// Build static files map from public directory
function buildStaticFiles(): Record<string, ReturnType<typeof file>> {
  const staticFiles: Record<string, ReturnType<typeof file>> = {};

  try {
    const files = readdirSync(publicDir);
    for (const fileName of files) {
      const filePath = join(publicDir, fileName);
      const stats = statSync(filePath);
      if (stats.isFile()) {
        staticFiles[`/${fileName}`] = file(filePath);
      }
    }
  } catch {
    console.warn("Could not read public directory");
  }

  return staticFiles;
}

const staticFiles = buildStaticFiles();

const server = serve({
  routes: {
    // Spread static files from public directory
    ...staticFiles,
    "/api/*": (req) => api.fetch(req),
    "/api/trpc/*": (req) =>
      fetchRequestHandler({
        endpoint: "/api/trpc",
        req,
        router: appRouter,
        createContext: () => ({}),
      }),
    // Serve index.html for all unmatched routes (SPA fallback)
    "/*": index,
  },
  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
