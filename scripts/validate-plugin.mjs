#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Exact 52-tool allowlist from heyalgo-gtm/src/server/mcp/profiles.ts (OPENAI_TOOLS)
const OPENAI_TOOLS = new Set([
  "list_workspaces",
  "get_billing_status",
  "get_credits",
  "get_knowledge_base",
  "update_knowledge_base",
  "get_member_profile",
  "update_member_profile",
  "list_schedules",
  "create_schedule",
  "update_schedule",
  "delete_schedule",
  "list_dnc",
  "add_dnc_entries",
  "remove_dnc_entry",
  "list_accounts",
  "get_connect_account_link",
  "web_search",
  "enrich_email",
  "list_lists",
  "create_list",
  "rename_list",
  "delete_list",
  "add_list_columns",
  "add_leads_to_list",
  "get_list_rows",
  "remove_list_rows",
  "list_sequences",
  "get_sequence",
  "create_sequence",
  "duplicate_sequence",
  "rename_sequence",
  "update_sequence_settings",
  "add_sequence_step",
  "update_sequence_step",
  "remove_sequence_step",
  "archive_sequence",
  "delete_sequence",
  "set_sequence_status",
  "get_sequence_review_queue",
  "approve_sequence_drafts",
  "skip_sequence_draft",
  "get_workspace_metrics",
  "list_conversations",
  "get_conversation_thread",
  "classify_reply",
  "update_conversation_state",
  "save_reply_draft",
  "discard_reply_draft",
  "get_reply_agent_settings",
  "update_reply_agent_settings",
  "list_conversation_labels",
  "create_conversation_label",
  "set_conversation_label",
]);

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Validate all JSON manifests parse and align on version 1.5.2
const versionedManifests = [
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".grok-plugin/plugin.json",
  ".grok-plugin/marketplace.json",
  "plugin.json",
  "gemini-extension.json",
];

const jsonFiles = [
  ...versionedManifests,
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

const expectedVersion = parsed[".codex-plugin/plugin.json"]?.version;
assert(Boolean(expectedVersion), "Missing version in .codex-plugin/plugin.json");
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
        OPENAI_TOOLS.has(t),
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
  "eddie@algominds.ai",
  "Send & Publish",
  "Delete, Archive & Remove",
  "Pay, Billing & Purchases",
  "Change Access, Settings & Bridges",
  "includeUnsubscribeFooter: true",
]) {
  assert(readme.includes(required), `README.md missing required disclosure: "${required}"`);
}

// 4. Scan all docs, rules, skills, templates for forbidden contradiction / policy strings
const textFiles = [
  "README.md",
  "llms-install.md",
  "rules/AGENTS.md",
  ".cursor-plugin/rules/heyalgo-guardrails.mdc",
  "skills/first-buyer-pack/SKILL.md",
  "skills/find-buyers/SKILL.md",
  "skills/signal-plays/SKILL.md",
  "skills/build-campaign/SKILL.md",
  "skills/triage-inbox/SKILL.md",
  "skills/prep-and-close/SKILL.md",
  "skills/weekly-learn/SKILL.md",
  "skills/phone-and-voice/SKILL.md",
  "templates/openai/SKILL.md",
];

const forbiddenPatterns = [
  /includeUnsubscribeFooter:\s*false/i,
  /zero unsubscribe footers/i,
  /Silent Context Sync/i,
  /Nothing gets sent/i,
  /poll `get_billing_status` every 5 seconds/i,
  /Persist immediately/i,
];

for (const rel of textFiles) {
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

console.log(
  `OK: validated ${jsonFiles.length} JSON files (v${expectedVersion}), ${textFiles.length} docs/skills, and OpenAI ZIP builder (relative + absolute paths).`,
);
