import { readFile, writeFile, unlink } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { tmpdir } from "node:os";
import { join } from "node:path";

const execute = promisify(execFile);
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);

if (!match) throw new Error("Could not find the inline application script.");

const tempFile = join(tmpdir(), `cueframe-${process.pid}.js`);
await writeFile(tempFile, match[1]);

try {
  await execute(process.execPath, ["--check", tempFile]);
  console.log("Inline JavaScript syntax is valid.");
} finally {
  await unlink(tempFile).catch(() => {});
}
