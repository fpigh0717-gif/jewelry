import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const { startServer } = require("next/dist/server/lib/start-server");

const args = process.argv.slice(2);
const readArg = (longName, shortName, fallback) => {
  const longIndex = args.indexOf(longName);
  if (longIndex >= 0 && args[longIndex + 1]) return args[longIndex + 1];
  const shortIndex = args.indexOf(shortName);
  if (shortIndex >= 0 && args[shortIndex + 1]) return args[shortIndex + 1];
  return fallback;
};

const hostname = readArg("--hostname", "-H", "127.0.0.1");
const port = Number(readArg("--port", "-p", process.env.PORT ?? "3000"));
const dir = path.resolve(process.cwd());

process.env.NODE_ENV = "development";
process.env.NEXT_TELEMETRY_DISABLED = process.env.NEXT_TELEMETRY_DISABLED ?? "1";
process.env.__NEXT_DISABLE_MEMORY_WATCHER = process.env.__NEXT_DISABLE_MEMORY_WATCHER ?? "1";

console.log(`Starting LUMIERE on http://${hostname}:${port}`);

await startServer({
  dir,
  port,
  hostname,
  allowRetry: false,
  isDev: true
});
