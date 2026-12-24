#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// The names the live server returns, per endpoint. To refresh them after the server gains or
// loses a tool, run scripts/refresh-served-tools.mjs (its header says how).
const served = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/served-tools.json"), "utf8"));
const isServedOn = (name, endpoint) => (served.tools[name] ?? "").split(" ").includes(endpoint);

// These files make up the ZIP submitted to the OpenAI directory, so they change only together
// with a new submission. The endpoint has dropped these names since; the next submission
// catches up. Any other name fails, and so does an entry here that is no longer needed.
const OPENAI_PACKAGE_FILES = [".codex-plugin/plugin.json", "templates/openai/SKILL.md"];
const OPENAI_PACKAGE_NEXT_SUBMISSION = new Set([
  "enrich_email",
  "set_sequence_status",
  "approve_sequence_drafts",
  "52 tools",
]);

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Validate all JSON manifests parse and share one version. The OpenAI package keeps the
// version it was submitted with, so .codex-plugin/plugin.json is parsed but not compared.
const versionedManifests = [
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".cursor-plugin/plugin.json",
  ".grok-plugin/plugin.json",
  ".grok-plugin/marketplace.json",
  "plugin.json",
  "gemini-extension.json",
  "antigravity/plugin.json",
  "plugins/heyalgo/plugin.json",
  "lobehub/lhm.plugin.json",
];

const jsonFiles = [
  ...versionedManifests,
  ".codex-plugin/plugin.json",
  ".mcp.json",
  "mcp.json",
  "mcp_config.json",
  ".cursor-plugin/mcp.json",
  "server.json",
  "templates/openai/.mcp.json",
];

const parsed = {};
for (const rel of jsonFiles) {
  const full = path.join(ROOT, rel);
  try {
    parsed[rel] = JSON.parse(fs.readFileSync(full, "utf8"));
  } catch (err) {
    errors.push(`Invalid JSON in ${rel}: ${err.message}`);
  }
}

const expectedVersion = parsed["plugin.json"]?.version;
assert(Boolean(expectedVersion), "Missing version in plugin.json");
for (const rel of versionedManifests) {
  const doc = parsed[rel];
  if (!doc) continue;
  const v = doc.version ?? doc.metadata?.version ?? doc.plugins?.[0]?.version;
  assert(v === expectedVersion, `${rel} version (${v}) !== ${expectedVersion}`);
  if (doc.plugins?.[0]?.version) {
    assert(
      doc.plugins[0].version === expectedVersion,
      `${rel} plugins[0].version (${doc.plugins[0].version}) !== ${expectedVersion}`,
    );
  }
}

// 2. Validate .codex-plugin/plugin.json OpenAI Directory constraints
const codex = parsed[".codex-plugin/plugin.json"];
if (codex) {
  const iface = codex.interface ?? {};
  assert(
    typeof iface.shortDescription === "string" && iface.shortDescription.length <= 30,
    `shortDescription exceeds 30 chars (${iface.shortDescription?.length})`,
  );
  assert(
    Array.isArray(iface.defaultPrompt) && iface.defaultPrompt.length >= 1 && iface.defaultPrompt.length <= 3,
    "defaultPrompt must have 1-3 items",
  );
  for (const [idx, prompt] of (iface.defaultPrompt ?? []).entries()) {
    assert(
      typeof prompt === "string" && prompt.length <= 128,
      `defaultPrompt[${idx}] exceeds 128 chars (${prompt?.length})`,
    );
  }
  const onboardingSkill = codex.extensions?.["com.openai"]?.onboardingSkill;
  assert(
    onboardingSkill && fs.existsSync(path.join(ROOT, onboardingSkill)),
    `onboardingSkill target missing in repo: ${onboardingSkill}`,
  );
  const positives = codex.extensions?.["com.openai"]?.review?.test_cases?.positive ?? [];
  assert(positives.length >= 5, `Expected >=5 positive test cases, found ${positives.length}`);
  for (const tc of positives) {
    const tools = String(tc.tools_triggered || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    assert(tools.length > 0, `Test case "${tc.description}" has no tools_triggered`);
    for (const t of tools) {
      assert(
        isServedOn(t, "openai"),
        `OpenAI test case "${tc.description}" references tool "${t}" not in /api/mcp/openai`,
      );
    }
  }
}

// 3. Validate README disclosures (Claude Findings #4, #5, #6, #7)
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
for (const required of [
  "Data sources:",
  "Legal basis:",
  "eddie@heyalgo.ai",
  "Send & Publish",
  "Delete, Archive & Remove",
  "Pay, Billing & Purchases",
  "Change Access, Settings & Bridges",
  "includeUnsubscribeFooter: true",
]) {
  assert(readme.includes(required), `README.md missing required disclosure: "${required}"`);
}

// 4. Scan all docs, rules, skills, templates for forbidden contradiction / policy strings
const docFiles = (dir = "") =>
  fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((d) => {
    const rel = path.posix.join(dir, d.name);
    if (!d.isDirectory()) return /\.(md|mdc|json)$/.test(d.name) ? [rel] : [];
    const isHidden = d.name.startsWith(".") && !/^\.([a-z]+-plugin|well-known)$/.test(d.name);
    return isHidden || ["node_modules", "dist", "out", "scripts"].includes(d.name) ? [] : docFiles(rel);
  });
const checkedDocs = docFiles();

const forbiddenPatterns = [
  /includeUnsubscribeFooter:\s*false/i,
  /zero unsubscribe footers/i,
  /Silent Context Sync/i,
  /Nothing gets sent/i,
  /poll `get_billing_status` every 5 seconds/i,
  /Persist immediately/i,
];

for (const rel of checkedDocs) {
  const body = fs.readFileSync(path.join(ROOT, rel), "utf8");
  for (const rx of forbiddenPatterns) {
    assert(!rx.test(body), `${rel} matches forbidden pattern ${rx}`);
  }
}

// 4b. Validate .well-known/agent-skills/index.json matches all skills/*/SKILL.md + SHA-256 digests
const skillsIndexRel = ".well-known/agent-skills/index.json";
const skillsIndexPath = path.join(ROOT, skillsIndexRel);
assert(fs.existsSync(skillsIndexPath), `Missing ${skillsIndexRel}`);
if (fs.existsSync(skillsIndexPath)) {
  const skillsIndex = JSON.parse(fs.readFileSync(skillsIndexPath, "utf8"));
  const skillDirs = fs
    .readdirSync(path.join(ROOT, "skills"), { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, "skills", d.name, "SKILL.md")))
    .map((d) => d.name)
    .sort();
  assert(
    Array.isArray(skillsIndex.skills) && skillsIndex.skills.length === skillDirs.length,
    `${skillsIndexRel} has ${skillsIndex.skills?.length} skills, expected ${skillDirs.length}`,
  );
  for (const dir of skillDirs) {
    const entry = skillsIndex.skills?.find((s) => s.name === dir);
    assert(Boolean(entry), `${skillsIndexRel} missing entry for skill "${dir}"`);
    if (entry) {
      const actualDigest =
        "sha256:" +
        crypto.createHash("sha256").update(fs.readFileSync(path.join(ROOT, "skills", dir, "SKILL.md"))).digest("hex");
      assert(
        entry.digest === actualDigest,
        `${skillsIndexRel} digest mismatch for "${dir}" (${entry.digest} !== ${actualDigest}). Run "node scripts/build-skills-index.mjs" to regenerate.`,
      );
      assert(
        typeof entry.description === "string" && entry.description.length > 20,
        `${skillsIndexRel} empty or short description for "${dir}"`,
      );
    }
  }
}

// 4c. The packaged copies of the skills and rules must match the originals
const listFiles = (dir) =>
  fs
    .readdirSync(path.join(ROOT, dir), { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile() && !d.parentPath.includes("__pycache__") && d.name !== ".DS_Store")
    .map((d) => path.relative(path.join(ROOT, dir), path.join(d.parentPath, d.name)))
    .sort();
for (const [original, copy] of [
  ["skills", "antigravity/skills"],
  ["skills", "plugins/heyalgo/skills"],
  ["rules", "antigravity/rules"],
]) {
  for (const rel of new Set([...listFiles(original), ...listFiles(copy)])) {
    const [a, b] = [original, copy].map((dir) => path.join(ROOT, dir, rel));
    assert(
      fs.existsSync(a) && fs.existsSync(b) && fs.readFileSync(a).equals(fs.readFileSync(b)),
      `${copy}/${rel} differs from ${original}/${rel}. Copy ${original}/ over ${copy}/.`,
    );
  }
}

// 4d. Every tool name in a skill, rule, manifest or README must be one the server serves
const NOT_TOOLS = new Set([
  "authorization_servers",
  "billing_required",
  "every_message",
  "has_phone",
  "linkedin_invite",
  "not_interested",
  "out_of_office",
  "skill_dir",
]);
const TOOL_LIKE_NAME = /(?<![\w/.-])[a-z][a-z0-9]*(?:_[a-z0-9]+)+(?![\w/]|\.(?:json|py|md)\b)/g;
const TOOL_COUNT = /\b(\d+)(\+?)[- ]tools?\b/g;

// JSON keys and the utm tags in links are not prose, so blank them out and keep the line numbers.
const readLines = (rel) =>
  fs
    .readFileSync(path.join(ROOT, rel), "utf8")
    .split("\n")
    .map((line) => (rel.endsWith(".json") ? line.replace(/^(\s*)"[^"]*"\s*:/, "$1") : line))
    .map((line) => line.replace(/(?<=[?&])utm_[a-z]+=[\w.-]*/g, ""));

const pending = new Set();
for (const rel of checkedDocs) {
  const isOpenAiPackage = OPENAI_PACKAGE_FILES.includes(rel);
  for (const [index, line] of readLines(rel).entries()) {
    const fail = (gap, message) => {
      if (isOpenAiPackage && OPENAI_PACKAGE_NEXT_SUBMISSION.has(gap)) pending.add(gap);
      else errors.push(`${rel}:${index + 1} ${message}`);
    };
    for (const [name] of line.matchAll(TOOL_LIKE_NAME)) {
      if (NOT_TOOLS.has(name)) continue;
      if (!served.tools[name]) fail(name, `names "${name}", which no documented endpoint serves`);
      else if (isOpenAiPackage && !isServedOn(name, "openai"))
        fail(name, `names "${name}", which /api/mcp/openai does not serve`);
      else if (!isOpenAiPackage && !isServedOn(name, "full") && !line.includes("exposed"))
        fail(name, `names "${name}", which /api/mcp does not serve. Say "when exposed" on that line`);
    }
    for (const [text, count, orMore] of line.matchAll(TOOL_COUNT)) {
      const isTrue = isOpenAiPackage
        ? Number(count) === served.counts.openai
        : orMore
          ? Number(count) <= served.counts.full
          : Object.values(served.counts).includes(Number(count));
      if (!isTrue) fail(`${count} tools`, `says "${text}", which matches no endpoint`);
    }
  }
}
for (const gap of OPENAI_PACKAGE_NEXT_SUBMISSION)
  assert(pending.has(gap), `"${gap}" is fixed: remove it from OPENAI_PACKAGE_NEXT_SUBMISSION`);

// 5. Test scripts/build-openai-zip.sh with BOTH relative and absolute paths
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "heyalgo-zip-test-"));
try {
  // Relative path test (regression test for Codex P2 bug from PR #15)
  execFileSync("bash", [path.join(ROOT, "scripts/build-openai-zip.sh"), "./relative-test.zip"], {
    cwd: tmpDir,
    stdio: "pipe",
  });
  const relZip = path.join(tmpDir, "relative-test.zip");
  assert(fs.existsSync(relZip), "Relative OUT_PATH ZIP was not created (regression!)");

  // Absolute path test
  const absZip = path.join(tmpDir, "nested/abs-test.zip");
  execFileSync("bash", [path.join(ROOT, "scripts/build-openai-zip.sh"), absZip], {
    cwd: ROOT,
    stdio: "pipe",
  });
  assert(fs.existsSync(absZip), "Absolute OUT_PATH ZIP was not created");

  // Inspect ZIP contents and verify strict OpenAI scoping
  const entries = execFileSync("unzip", ["-Z1", absZip], { encoding: "utf8" })
    .trim()
    .split("\n")
    .filter(Boolean);
  assert(entries.includes(".codex-plugin/plugin.json"), "ZIP missing .codex-plugin/plugin.json");
  assert(entries.includes(".mcp.json"), "ZIP missing .mcp.json");
  assert(entries.includes("skills/heyalgo/SKILL.md"), "ZIP missing skills/heyalgo/SKILL.md");
  assert(
    !entries.some((e) => e.startsWith("skills/phone-and-voice") || e.startsWith("skills/first-buyer-pack")),
    `ZIP leaked non-OpenAI skills: ${entries.join(", ")}`,
  );

  const stagedMcp = JSON.parse(execFileSync("unzip", ["-p", absZip, ".mcp.json"], { encoding: "utf8" }));
  assert(
    stagedMcp.mcpServers?.heyalgo?.url === "https://app.heyalgo.ai/api/mcp/openai",
    `Staged .mcp.json URL wrong: ${stagedMcp.mcpServers?.heyalgo?.url}`,
  );

  const stagedManifest = JSON.parse(
    execFileSync("unzip", ["-p", absZip, ".codex-plugin/plugin.json"], { encoding: "utf8" }),
  );
  assert(
    stagedManifest.extensions?.["com.openai"]?.onboardingSkill === "./skills/heyalgo/SKILL.md",
    `Staged onboardingSkill mismatch: ${stagedManifest.extensions?.["com.openai"]?.onboardingSkill}`,
  );

  const stagedSkill = execFileSync("unzip", ["-p", absZip, "skills/heyalgo/SKILL.md"], { encoding: "utf8" });
  for (const leaked of ["create_subscription_checkout_link", "stripe", "Telnyx", "discover_monid_tools", "$200"]) {
    assert(
      !stagedSkill.toLowerCase().includes(leaked.toLowerCase()),
      `Staged OpenAI SKILL.md contains disallowed non-OpenAI term: "${leaked}"`,
    );
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

if (errors.length > 0) {
  console.error("Validation FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

if (pending.size > 0)
  console.warn(`NOTE: update in the next OpenAI submission: ${[...pending].join(", ")}.`);
console.log(
  `OK: validated ${jsonFiles.length} JSON files (v${expectedVersion}), tool names in ${checkedDocs.length} files against ${Object.keys(served.tools).length} served tools (list of ${served.refreshed}), and OpenAI ZIP builder (relative + absolute paths).`,
);
