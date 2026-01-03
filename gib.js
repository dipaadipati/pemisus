#!/usr/bin/env node
import { readFileSync } from "fs";
import { spawn } from "child_process";

const [, , cmd, scriptName, ...args] = process.argv;

if (cmd !== "run" || !scriptName) {
    console.error("Usage: [npx|bun|yarn|pnpm] gib run <script> [args]");
    process.exit(1);
}

const pkg = JSON.parse(readFileSync("package.json", "utf-8"));
const scripts = pkg.scripts || {};

if (!scripts[scriptName]) {
    console.error(`Script "${scriptName}" tidak ditemukan di package.json`);
    process.exit(1);
}

const child = spawn(scripts[scriptName], {
    shell: true,
    stdio: "inherit"
});

child.on("exit", code => process.exit(code));
