// Starts Vitest with the drive letter in upper case. On Windows a shell can report the working directory as
// `d:\...` while Node resolves modules under `D:\...`; Vite then loads the test runner twice and every test
// fails with "Vitest failed to find the current suite". Elsewhere this simply runs Vitest.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const cwd = process.cwd().replace(/^[a-z]:/, (drive) => drive.toUpperCase());
const bin = join(dirname(createRequire(`${cwd}/package.json`).resolve("vitest/package.json")), "vitest.mjs");
const child = spawn(process.execPath, [bin, ...process.argv.slice(2)], { cwd, stdio: "inherit" });
child.on("exit", (code, signal) => process.exit(signal ? 1 : (code ?? 1)));
