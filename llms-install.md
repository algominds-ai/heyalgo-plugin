# Installing HeyAlgo MCP Server (Agent & One-Click Setup Guide)

This file guides AI coding agents (Cline, Cursor, VS Code Copilot, Windsurf, Roo Code, Claude Code, Gemini CLI, and Antigravity) to configure **HeyAlgo's hosted remote MCP server** in one step.

## Server Details

- **Server Name:** `heyalgo`
- **Official Claude Directory (1-click Web/Desktop):** `https://claude.ai/directory/heyalgo-ai`
- **Official IDE Extensions:** VS Code Marketplace (`https://marketplace.visualstudio.com/items?itemName=heyalgo.heyalgo-mcp`) | Open VSX Registry for Cursor/Windsurf/Kiro/Antigravity (`https://open-vsx.org/extension/heyalgo/heyalgo-mcp`)
- **Official MCP Registry ID:** `ai.heyalgo/mcp` (`https://github.com/mcp/ai.heyalgo/mcp`)
- **Transport:** Streamable HTTP (remote hosted server - no local packages, Docker containers, or static API keys required)
- **Endpoint URL (full catalog):** `https://app.heyalgo.ai/api/mcp`
- **Endpoint URL (core profile, recommended for IDE context efficiency):** `https://app.heyalgo.ai/api/mcp?profile=core`
- **Endpoint URL (research-only profile, zero send/delete/pay/access tools):** `https://app.heyalgo.ai/api/mcp?profile=research`
- **Endpoint URL (OpenAI Directory 52-tool non-commerce profile):** `https://app.heyalgo.ai/api/mcp/openai`
- **Authentication:** Browser-based OAuth 2.1 + PKCE (`S256`) with RFC 7591 Dynamic Client Registration and RFC 9728 Protected Resource Metadata

## What Server Tools Can Do

The full `/api/mcp` server exposes tools that can **read and research** workspace and public web data, **create and edit** lists and draft sequences, **send and publish** outbound emails, LinkedIn messages, SMS/MMS, and voice calls (when explicitly approved), **permanently delete or archive** lists, rows, sequences, schedules, automations, workspaces, and phone lines, **create checkout links or buy** credit-funded domains, mailboxes, and phone numbers, and **change access or settings** (client workspaces, member invites, DNS, and Slack/Teams/chat bridges). Keep `autoApprove` empty (`[]`) so the host confirms sensitive actions, or connect `?profile=research` if you only want read, web search, enrichment, and list building.

## Business Contact Data Sources, Legal Basis & Opt-Out

- **Data sources:** Public company websites and public web data (Exa search), customer-supplied lists/CRMs, and workspace-configured B2B enrichment providers (e.g., BetterContact).
- **Legal basis:** Customer acts as controller relying on B2B legitimate interests (UK/EU GDPR Art. 6(1)(f) with LIA) or prior recipient consent where required (including prior opt-in consent for commercial Gmail sends per Privacy Policy §26.7); Algominds acts as processor and limited DNC/suppression controller.
- **Opt-out & removal:** Any listed person may object, opt out, or request erasure free of charge anytime by emailing `eddie@heyalgo.ai` (privacy) or `contact@heyalgo.ai`, or by replying to opt out (`list_dnc`, `add_dnc_entries`, `manage_phone_dnc`). Full policy: https://heyalgo.ai/privacy.

## Step 1: Add HeyAlgo to MCP Settings

### Claude (Web & Desktop)

Install in 1 click from the official Anthropic Claude Directory:

- `https://claude.ai/directory/heyalgo-ai`

### Cline (`cline_mcp_settings.json`)

Add the following entry inside `"mcpServers"` in Cline's `cline_mcp_settings.json`:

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

> Use `"url": "https://app.heyalgo.ai/api/mcp"` for all 150+ tools, or `"url": "https://app.heyalgo.ai/api/mcp?profile=research"` for research and list building only. Compare 33 B2B sales MCP servers at `https://heyalgo.ai/mcp/benchmark`.

### VS Code / GitHub Copilot (Official Marketplace)

Install the official **HeyAlgo MCP** extension from the VS Code Marketplace (`https://marketplace.visualstudio.com/items?itemName=heyalgo.heyalgo-mcp`) or the GitHub MCP Registry (`https://github.com/mcp/ai.heyalgo/mcp`). For workspace-scoped config in `.vscode/mcp.json`:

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

### Cursor (`.cursor/mcp.json`) & Windsurf (`mcp_config.json`)

```json
{
  "mcpServers": {
    "heyalgo": {
      "url": "https://app.heyalgo.ai/api/mcp"
    }
  }
}
```

### Claude Code CLI

```bash
claude mcp add --transport http heyalgo https://app.heyalgo.ai/api/mcp?profile=core
```

## Step 2: Complete OAuth 2.1 Sign-In

1. Reload or connect the `heyalgo` server in your MCP client.
2. When prompted, complete the browser OAuth 2.1 sign-in flow at `https://app.heyalgo.ai` (no API keys to copy-paste).
3. Verify connectivity by calling `list_workspaces`.

## Verification Checklist

- Confirm `https://app.heyalgo.ai/.well-known/oauth-protected-resource/api/mcp` returns HTTP `200` with `authorization_servers: ["https://app.heyalgo.ai"]`.
- Confirm `list_workspaces` returns the user's active HeyAlgo workspace after OAuth sign-in.
- Do not ask the user for an API key or run `npm install` / `uvx` - HeyAlgo is 100% hosted remotely.
