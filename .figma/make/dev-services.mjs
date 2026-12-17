import { spawn } from "node:child_process";
import { resolve } from "node:path";

if (!process.env.PORT) throw new Error("Make must supply PORT.");

const services = [
  spawn(
    resolve(".cache/make-python/bin/python"),
    ["-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", "8000"],
    {
      cwd: "backend",
      env: { ...process.env, PYTHONDONTWRITEBYTECODE: "1" },
      detached: true,
      stdio: "inherit",
    },
  ),
  spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "dev", "--hostname", "0.0.0.0", "--port", process.env.PORT],
    { cwd: "frontend/my-app", detached: true, stdio: "inherit" },
  ),
];

let stopping = false;
function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const service of services) {
    if (!service.pid) continue;
    try {
      process.kill(-service.pid, "SIGTERM");
    } catch (error) {
      if (error.code !== "ESRCH") throw error;
    }
  }
}

for (const service of services) {
  service.on("exit", (code) => stop(code || 1));
  service.on("error", (error) => {
    console.error(error);
    stop(1);
  });
}
process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
