#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILLS_DIR = path.join(ROOT, "skills");
const OUT_FILE = path.join(ROOT, ".well-known/agent-skills/index.json");
const RAW_BASE = "https://raw.githubusercontent.com/algominds-ai/heyalgo-plugin/main/skills";

function parseFrontmatter(md) {
  const match = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return { name: "", description: "" };
  const fm = match[1];
  const nameMatch = fm.match(/^name:\s*(.+)$/m);
  const name = nameMatch ? nameMatch[1].trim().replace(/^["']|["']$/g, "") : "";

  let description = "";
  const lines = fm.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^description:\s*/.test(line)) {
      const rest = line.replace(/^description:\s*/, "").trim();
      if (rest === ">" || rest === ">-" || rest === "|" || rest === "|-") {
        const block = [];
        for (let j = i + 1; j < lines.length; j++) {
          if (/^[ \t]+/.test(lines[j])) {
            block.push(lines[j].trim());
          } else if (lines[j].trim() === "") {
            block.push("");
          } else {
            break;
          }
        }
        description = block.join(" ").replace(/\s+/g, " ").trim();
      } else {
        description = rest.replace(/^["']|["']$/g, "");
      }
      break;
    }
  }
  return { name, description };
}

const skillDirs = fs
  .readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const skills = [];
for (const dir of skillDirs) {
  const filePath = path.join(SKILLS_DIR, dir, "SKILL.md");
  if (!fs.existsSync(filePath)) continue;
  const raw = fs.readFileSync(filePath);
  const text = raw.toString("utf8");
  const { name, description } = parseFrontmatter(text);
  const digest = "sha256:" + crypto.createHash("sha256").update(raw).digest("hex");
  skills.push({
    name: name || dir,
    type: "skill-md",
    path: `skills/${dir}/SKILL.md`,
    description,
    url: `${RAW_BASE}/${dir}/SKILL.md`,
    digest,
  });
}

const index = {
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  name: "heyalgo",
  description:
    "Official HeyAlgo GTM skills: dated buying-signal discovery, signal plays, anti-slop compliant campaign drafting, Master Inbox triage, call prep & deal recovery, weekly autoresearch, and Telnyx/LiveKit voice through one OAuth 2.1 MCP server.",
  skills,
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(index, null, 2) + "\n");
console.log(`Generated ${path.relative(ROOT, OUT_FILE)} with ${skills.length} skills.`);
