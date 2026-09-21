const { spawn } = require("node:child_process");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");
const clientDir = path.join(rootDir, "Product-ReactAPI");
const children = [];

const startProcess = (name, command, args, cwd) => {
  const child = spawn(command, args, {
    cwd,
    stdio: ["inherit", "pipe", "pipe"],
  });

  children.push(child);

  const prefixOutput = (stream, write) => {
    stream.on("data", (chunk) => {
      const lines = chunk.toString().split(/\r?\n/).filter(Boolean);
      for (const line of lines) {
        write(`[${name}] ${line}\n`);
      }
    });
  };

  prefixOutput(child.stdout, process.stdout.write.bind(process.stdout));
  prefixOutput(child.stderr, process.stderr.write.bind(process.stderr));

  child.on("exit", (code, signal) => {
    if (signal) {
      return;
    }

    if (code !== 0) {
      console.error(`[${name}] exited with code ${code}`);
      stopAll(code);
    }
  });

  return child;
};

const stopAll = (exitCode = 0) => {
  for (const child of children) {
    if (!child.killed) {
      child.kill();
    }
  }

  process.exit(exitCode);
};

process.on("SIGINT", () => stopAll(0));
process.on("SIGTERM", () => stopAll(0));

startProcess("api", "node", ["index.js"], rootDir);

if (process.platform === "win32") {
  startProcess(
    "web",
    "cmd.exe",
    ["/d", "/s", "/c", "npm run dev -- --host 127.0.0.1"],
    clientDir,
  );
} else {
  startProcess(
    "web",
    "npm",
    ["run", "dev", "--", "--host", "127.0.0.1"],
    clientDir,
  );
}
