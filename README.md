# HeyAlgo Plugin for Cursor, Google Antigravity & Gemini CLI

Connect **HeyAlgo** (`https://heyalgo.ai`) directly to **Cursor / Grok Build**, **Google Antigravity** (App, CLI, IDE, and Remote Agents), and **Gemini CLI** over the official Model Context Protocol (MCP) server (`https://app.heyalgo.ai/api/mcp`).

## What's Included

- **Hosted Remote MCP Server (`https://app.heyalgo.ai/api/mcp`)**: Streamable HTTP with OAuth 2.1 + PKCE (`S256`), RFC 7591 Dynamic Client Registration, scoped toolset profiles (`?profile=core|research|outreach|agency|full`), Gmail read-only (`canSend`/`readOnly`/`reconnectUrl`) diagnostics, live billing & trial promo discovery (`get_billing_status`), and built-in MCP prompts including `run_10of10_sales_demo`. Optional `1.1` composite tools (`get_workspace_snapshot`, `create_campaign_from_buyers`, `unlock_golden_lead`, `send_self_test`, `simulate_buyer_reply`, `create_signal_watch`) activate automatically when exposed by the server.
- **Interactive 4-Channel MCP Apps (`ui://` views)**: Renders HeyAlgo's **Obsidian Spotlight Cards** (1-5 buyers with 1-click Golden Email unlock) & **Buyer Signal Radar**, **10/10 Buyer Dossier**, **4-Channel Outreach Flow Blueprint & Pipeline Simulator**, **Master Inbox with native Gmail/Outlook, LinkedIn Chat & Titanium iPhone SMS frames** (including zero-send Reply Agent sandbox & Win Proof Card PNG export), and **GTM Command HUD** directly inside MCP Apps-capable hosts like Antigravity App and Claude.
- **5 Guided Omnichannel GTM Skills**:
  - `/first-buyer-pack` — Run the full self-serve discovery-to-launch experience: 3-question ICP discovery, `<45-day` live signal hunt, honest 5-factor PLI (`>=90/100`) + transparent rejected candidates, named 3-person Buying Chain, sendable 1-page Cracked Lead Magnet ("Pretzel"), zero-link multi-channel copy, live list + draft sequence creation, 1-to-10 live recalibration, and spoken-ACV ROI checkout.
  - `/find-buyers` — Research in-market buyers with dated buying signals (`web_search` + managed research catalog), save and enrich email, LinkedIn, and phone channels, and open the Buyer Signal Radar.
  - `/build-campaign` — Build a 4-channel Email + LinkedIn + Telnyx SMS (`has_phone` branching) + AI Voice sequence with human-fast Reply Agent settings, pre-flight issue/warning checks, and pipeline modeling.
  - `/triage-inbox` — Triage unified Email, LinkedIn, SMS, and AI Voice replies, classify sentiment, tune the human-fast SMS Reply Agent, and save warm booking or objection-handling drafts.
  - `/phone-and-voice` — Set up Telnyx 10DLC/UK compliance, configure the human-fast SMS Reply Agent (90-210s human cadence + live calendar booking), and operate LiveKit GPT-Live 1.1 AI Voice calls with TCPA consent and DNC enforcement.
- **Deliverability, Sequence & TCPA Guardrails (`rules/AGENTS.md`)**: Enforces plain-text link-free cold emails, blank LinkedIn connection invites, exact `templateVariables`, DNC/opt-out & TCPA consent compliance, and explicit user confirmation before launching live campaigns, auto-send, or billable purchases.

## Installation

### Cursor / Grok Build

Install from the **Cursor Marketplace** (`Customize -> Plugins`), or test locally by cloning into `~/.cursor/plugins/local/heyalgo`:

```bash
git clone https://github.com/algominds-ai/heyalgo-plugin ~/.cursor/plugins/local/heyalgo
```

### Google Antigravity CLI / App

```bash
# Install directly from GitHub
agy plugin install https://github.com/algominds-ai/heyalgo-plugin
```

Once published in the Antigravity Partner Marketplace:

```bash
agy plugin install heyalgo@antigravity-plugins-partners
```

### Gemini CLI

```bash
gemini extensions install https://github.com/algominds-ai/heyalgo-plugin
```

### Cline, VS Code, Windsurf, Claude Code & Any Remote MCP Client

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

**Claude Code CLI:**

```bash
claude mcp add --transport http heyalgo https://app.heyalgo.ai/api/mcp?profile=core
```

*(Use `https://app.heyalgo.ai/api/mcp` without `?profile=core` if you want the full 140+ tool catalog including agency white-label and telephony compliance tools.)*

## Authentication

HeyAlgo uses browser-based OAuth 2.1 with PKCE and Dynamic Client Registration. After installing the plugin, invoke any HeyAlgo prompt and complete sign-in in your browser using your HeyAlgo account (`https://app.heyalgo.ai`).

## Example Prompts

- *"Run discovery on my business, find my single best 90+ PLI buyer with proof, build a sendable lead magnet and 3-channel copy, and save them to HeyAlgo"*
- *"Find 20 Series A B2B buyers showing active hiring or funding signals and open the Buyer Signal Radar"*
- *"Build a 4-channel Email, LinkedIn, and SMS outreach sequence with has_phone branching and preview real personalization"*
- *"Open my Master Inbox and SMS reply threads, triage positive replies, and draft warm booking responses"*
- *"Check my Telnyx SMS lines, configure the human-fast SMS Reply Agent, and check AI Voice call readiness"*

## Support & Documentation

- Website: https://heyalgo.ai
- App: https://app.heyalgo.ai
- Algo University & OAuth Guides: https://heyalgo.ai/university
- Authentication Docs: https://heyalgo.ai/auth.md
- Support: support@heyalgo.ai
