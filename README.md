# HeyAlgo Plugin for Cursor, Google Antigravity & Gemini CLI

Connect **HeyAlgo** (`https://heyalgo.ai`) directly to **Cursor / Grok Build**, **Google Antigravity** (App, CLI, IDE, and Remote Agents), and **Gemini CLI** over the official Model Context Protocol (MCP) server (`https://app.heyalgo.ai/api/mcp`).

## What's Included

- **Hosted Remote MCP Server (`https://app.heyalgo.ai/api/mcp`)**: Streamable HTTP with OAuth 2.1 + PKCE (`S256`) and RFC 7591 Dynamic Client Registration — no manual API keys required.
- **Interactive MCP Apps (`ui://` views)**: Renders HeyAlgo's live **Buyer Signal Radar**, **Orbital Buyer Lists Universe**, **Multi-Channel Outreach Blueprint & 30-Day Pipeline Simulator**, **Master Inbox Signal Pulse** (with 1-click redacted Win Proof Card export), and **GTM Command HUD** directly inside MCP Apps-capable hosts like Antigravity App.
- **3 Guided Outbound Skills**:
  - `/find-buyers` — Research in-market buyers with dated buying signals, save and enrich them, and open the Buyer Signal Radar.
  - `/build-campaign` — Build a multi-channel email + LinkedIn sequence with real-lead preview and pipeline modeling.
  - `/triage-inbox` — Triage unified replies, classify sentiment, and save booking or objection-handling drafts.
- **Deliverability & Safety Guardrails (`rules/AGENTS.md`)**: Enforces plain-text link-free cold emails, DNC/opt-out compliance, and explicit user confirmation before launching live campaigns or billable purchases.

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

## Authentication

HeyAlgo uses browser-based OAuth 2.1 with PKCE and Dynamic Client Registration. After installing the plugin, invoke any HeyAlgo prompt and complete sign-in in your browser using your HeyAlgo account (`https://app.heyalgo.ai`).

## Example Prompts

- *"Find 20 Series A B2B buyers showing active hiring or funding signals and open the Buyer Signal Radar"*
- *"Build a 3-step email and LinkedIn outreach sequence from my top buyer list and preview real personalization"*
- *"Open my Master Inbox, triage positive replies, and draft booking responses"*

## Support & Documentation

- Website: https://heyalgo.ai
- App: https://app.heyalgo.ai
- Authentication Docs: https://heyalgo.ai/auth.md
- Support: support@heyalgo.ai
