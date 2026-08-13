import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const repository = "Dng-D/Website-Veritas-Law-Firm";
const token = process.env.GH_TOKEN;
if (!token) throw new Error("GH_TOKEN is required");

const ignored = new Set([".git", "node_modules", "dist", "data", ".env"]);
async function collect(directory, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const entryRelative = path.posix.join(relative, entry.name);
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collect(entryPath, entryRelative));
    else if (entry.isFile()) files.push({ absolute: entryPath, relative: entryRelative });
  }
  return files;
}
async function request(endpoint, body) {
  const response = await fetch(`https://api.github.com/repos/${repository}${endpoint}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "Content-Type": "application/json", "X-GitHub-Api-Version": "2022-11-28" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${endpoint}: ${response.status} ${await response.text()}`);
  return response.json();
}

const files = await collect(root);
const tree = [];
for (const file of files) {
  const [content, metadata] = await Promise.all([readFile(file.absolute), stat(file.absolute)]);
  const blob = await request("/git/blobs", { content: content.toString("base64"), encoding: "base64" });
  tree.push({ path: file.relative, mode: metadata.mode & 0o111 ? "100755" : "100644", type: "blob", sha: blob.sha });
}
const createdTree = await request("/git/trees", { tree });
const commit = await request("/git/commits", { message: "feat: standalone Node.js Veritas Law Firm website", tree: createdTree.sha, parents: [] });
await request("/git/refs", { ref: "refs/heads/main", sha: commit.sha });
console.log(JSON.stringify({ files: files.length, commit: commit.sha, url: `https://github.com/${repository}/commit/${commit.sha}` }));
