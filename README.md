# HeyAlgo Official MCP Server & Universal AI Plugin

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-ai.heyalgo%2Fmcp-000000?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=heyalgo)
[![HeyAlgo MCP connector on Glama](https://glama.ai/mcp/connectors/ai.heyalgo/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/ai.heyalgo/mcp)
[![MCPServers.org](https://img.shields.io/badge/MCPServers.org-Live-10b981?style=flat-square)](https://mcpservers.org/servers/heyalgo-ai-mcp)
[![Gemini CLI Extensions](https://img.shields.io/badge/Gemini%20CLI-Extension-4285F4?style=flat-square)](https://geminicli.com/extensions/)
[![Vercel skills.sh](https://img.shields.io/badge/skills.sh-5%20Skills-000000?style=flat-square)](https://www.skills.sh/algominds-ai/heyalgo-plugin)
[![Auth](https://img.shields.io/badge/Auth-OAuth%202.1%20%2B%20PKCE-c6ff00?style=flat-square&labelColor=080808)](https://heyalgo.ai/auth.md)

Connect **HeyAlgo** (`https://heyalgo.ai`) directly to **Claude Code**, **Claude (Web / Desktop)**, **Cursor / Grok Build**, **VS Code / GitHub Copilot**, **ChatGPT / Codex**, **AWS Kiro**, **Raycast**, **Google Antigravity**, **Gemini CLI**, **Cline**, **Kilo Code**, and **Windsurf** over the hosted Streamable HTTP MCP server (`https://app.heyalgo.ai/api/mcp`).

> **Zero static API keys. Zero local builds.** HeyAlgo uses browser OAuth 2.1 + PKCE (`S256`) with RFC 7591 Dynamic Client Registration and RFC 9728 Protected Resource Metadata.

## One-Click Install

- **Cursor (1-click deeplink):** [Install HeyAlgo in Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=heyalgo&config=eyJ0eXBlIjoiaHR0cCIsInVybCI6Imh0dHBzOi8vYXBwLmhleWFsZ28uYWkvYXBpL21jcCJ9)
- **VS Code (1-click deeplink):** [Install HeyAlgo in VS Code](vscode:mcp/install?%7B%22name%22%3A%22heyalgo%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapp.heyalgo.ai%2Fapi%2Fmcp%22%7D)
- **AWS Kiro (1-click install):** [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=heyalgo&config=%7B%22url%22%3A%22https%3A%2F%2Fapp.heyalgo.ai%2Fapi%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)
- **Vercel `skills.sh` (install all 5 skills into any agent):**
  ```bash
  npx skills add algominds-ai/heyalgo-plugin
  ```
- **Claude Code Plugin Marketplace:**
  ```bash
  /plugin marketplace add algominds-ai/heyalgo-plugin
  /plugin install heyalgo@heyalgo
  ```
- **Claude Code CLI (MCP only):**
  ```bash
  claude mcp add --transport http heyalgo https://app.heyalgo.ai/api/mcp?profile=core
  ```

## What's Included

- **Hosted Remote MCP Server (`https://app.heyalgo.ai/api/mcp`)**: Streamable HTTP (`ai.heyalgo/mcp` on the Official MCP Registry) with OAuth 2.1 + PKCE (`S256`), RFC 7591 Dynamic Client Registration, scoped toolset profiles (`?profile=core|research|outreach|agency|full`), Gmail read-only (`canSend`/`readOnly`/`reconnectUrl`) diagnostics, live billing & trial promo discovery (`get_billing_status`), and built-in MCP prompts including `run_10of10_sales_demo`.
- **Interactive 4-Channel MCP Apps (`ui://` views)**: Renders HeyAlgo's **Obsidian Spotlight Cards** (1-5 buyers with 1-click Golden Email unlock) & **Buyer Signal Radar**, **10/10 Buyer Dossier**, **4-Channel Outreach Flow Blueprint & Pipeline Simulator**, **Master Inbox with native Gmail/Outlook, LinkedIn Chat & Titanium iPhone SMS frames** (including zero-send Reply Agent sandbox & Win Proof Card PNG export), and **GTM Command HUD** directly inside MCP Apps-capable hosts like Antigravity App and Claude.
- **5 Guided Omnichannel GTM Skills (`skills/*/SKILL.md`)**:
  - `/first-buyer-pack` — 3-question ICP discovery, `<45-day` live signal hunt, honest 5-factor PLI (`>=90/100`) + rejected candidates, named 3-person Buying Chain, sendable 1-page Lead Magnet, zero-link multi-channel copy, live list + draft sequence creation, and 1-to-10 live recalibration.
  - `/find-buyers` — Research in-market buyers with dated buying signals (`web_search` + managed research catalog), save and enrich email, LinkedIn, and phone channels, and open the Buyer Signal Radar.
  - `/build-campaign` — Build a 4-channel Email + LinkedIn + Telnyx SMS (`has_phone` branching) + AI Voice sequence with human-fast Reply Agent settings, pre-flight issue/warning checks, and pipeline modeling.
  - `/triage-inbox` — Triage unified Email, LinkedIn, SMS, and AI Voice replies, classify sentiment, tune the human-fast SMS Reply Agent, and save warm booking or objection-handling drafts.
  - `/phone-and-voice` — Set up Telnyx 10DLC/UK compliance, configure the human-fast SMS Reply Agent (90-210s human cadence + live calendar booking), and operate LiveKit GPT-Live 1.1 AI Voice calls with TCPA consent and DNC enforcement.
- **Deliverability, Sequence & TCPA Guardrails (`rules/AGENTS.md`)**: Enforces plain-text link-free cold emails, blank LinkedIn connection invites, exact `templateVariables`, DNC/opt-out & TCPA consent compliance, and explicit user confirmation before launching live campaigns, auto-send, or billable purchases.

## Installation by Client

### Claude Code

Install the complete plugin (hosted MCP server + 5 GTM skills) from this repo's built-in `.claude-plugin/marketplace.json`:

```bash
/plugin marketplace add algominds-ai/heyalgo-plugin
/plugin install heyalgo@heyalgo
```

Or connect just the remote MCP server:

```bash
claude mcp add --transport http heyalgo https://app.heyalgo.ai/api/mcp?profile=core
```

### Cursor / Grok Build

Click the [1-click Cursor deeplink](cursor://anysphere.cursor-deeplink/mcp/install?name=heyalgo&config=eyJ0eXBlIjoiaHR0cCIsInVybCI6Imh0dHBzOi8vYXBwLmhleWFsZ28uYWkvYXBpL21jcCJ9), install from the **Cursor Marketplace** (`Customize -> Plugins`), or test the full plugin locally:

```bash
git clone https://github.com/algominds-ai/heyalgo-plugin ~/.cursor/plugins/local/heyalgo
```

### Google Antigravity CLI / App

```bash
agy plugin install https://github.com/algominds-ai/heyalgo-plugin
```

### Gemini CLI

```bash
gemini extensions install https://github.com/algominds-ai/heyalgo-plugin
```

### Cline, Kilo Code, VS Code, Windsurf & Any Remote MCP Client

HeyAlgo is a hosted **Streamable HTTP** remote MCP server (no local build or static API key required). See [`llms-install.md`](./llms-install.md) for agent-assisted 1-click setup.

**Cline (`cline_mcp_settings.json`):**

```json
{
  "mcpServers": {
    "heyalgo": {
      "url": "https://app.heyalgo.ai/api/mcp?profile=core",
      "type": "streamableHttp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

**VS Code / GitHub Copilot (`.vscode/mcp.json`):**

```json
{
  "servers": {
    "heyalgo": {
      "type": "http",
      "url": "https://app.heyalgo.ai/api/mcp?profile=core"
    }
  }
}
```

*(Use `https://app.heyalgo.ai/api/mcp` without `?profile=core` if you want the full 140+ tool catalog including agency white-label and telephony compliance tools.)*

## Authentication & Compliance Safeguards

HeyAlgo uses browser-based OAuth 2.1 with PKCE (`S256`) and RFC 7591 Dynamic Client Registration. After installing, invoke any HeyAlgo tool or prompt and complete sign-in in your browser using your HeyAlgo account (`https://app.heyalgo.ai`).

- **Human approval by default:** Draft sequences stay paused in review mode and require explicit user confirmation before launching.
- **Suppression & recipient permission:** Enforces server-side Do-Not-Contact suppression, opt-out handling, and recorded prior recipient consent checks before commercial Gmail sends ([Privacy Policy §26.7](https://heyalgo.ai/privacy)).
- **Data scope & telemetry:** Designed strictly for B2B account research and sales workflows (not intended for personal health or special-category data per [Privacy Policy §6.9](https://heyalgo.ai/privacy)). Minimal technical telemetry (tool name, workspace ID, and error status) is logged for reliability; mailbox contents and contact lists are not sent to analytics or error-tracking services.

## Example Prompts

- *"Run discovery on my business, find my single best 90+ PLI buyer with proof, build a sendable lead magnet and 3-channel copy, and save them to HeyAlgo"*
- *"Find 20 Series A B2B buyers showing active hiring or funding signals and open the Buyer Signal Radar"*
- *"Build a 4-channel Email, LinkedIn, and SMS outreach sequence with has_phone branching and preview real personalization"*
- *"Open my Master Inbox and SMS reply threads, triage positive replies, and draft warm booking responses"*
- *"Check my Telnyx SMS lines, configure the human-fast SMS Reply Agent, and check AI Voice call readiness"*

## Support & Documentation

- Website: https://heyalgo.ai
- Hosted MCP Docs: https://heyalgo.ai/mcp
- Walkthrough Video: https://heyalgo.ai/demos/heyalgo-mcp-walkthrough.mp4
- App: https://app.heyalgo.ai
- Algo University & OAuth Guides: https://heyalgo.ai/university
- Authentication Spec: https://heyalgo.ai/auth.md
- Privacy Policy: https://heyalgo.ai/privacy
- Terms of Service: https://heyalgo.ai/terms
- Security & DPA: https://heyalgo.ai/security
- Support: support@heyalgo.ai (https://heyalgo.ai/mcp)
