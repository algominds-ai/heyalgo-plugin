# Installing HeyAlgo MCP Server (Agent & One-Click Setup Guide)

This file guides AI coding agents (Cline, Cursor, VS Code Copilot, Windsurf, Roo Code, Claude Code, Gemini CLI, and Antigravity) to configure **HeyAlgo's hosted remote MCP server** in one step.

## Server Details

- **Server Name:** `heyalgo`
- **Official MCP Registry ID:** `ai.heyalgo/mcp`
- **Transport:** Streamable HTTP (remote hosted server — no local packages, Docker containers, or static API keys required)
- **Endpoint URL (full catalog):** `https://app.heyalgo.ai/api/mcp`
- **Endpoint URL (lean core profile, recommended for IDE context efficiency):** `https://app.heyalgo.ai/api/mcp?profile=core`
- **Authentication:** Browser-based OAuth 2.1 + PKCE (`S256`) with RFC 7591 Dynamic Client Registration and RFC 9728 Protected Resource Metadata

## Step 1: Add HeyAlgo to MCP Settings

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

> If the user wants all 140+ HeyAlgo tools (including agency white-label, telephony compliance, and publisher studio tools), use `"url": "https://app.heyalgo.ai/api/mcp"` instead of `?profile=core`.

### VS Code / GitHub Copilot (`.vscode/mcp.json`)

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
2. When prompted, complete the browser OAuth 2.1 sign-in flow at `https://app.heyalgo.ai` (supports email magic link / Google sign-in; no API keys to copy-paste).
3. Verify connectivity by calling `list_workspaces` or `get_workspace_snapshot`.

## Verification Checklist

- Confirm `https://app.heyalgo.ai/.well-known/oauth-protected-resource/api/mcp` returns HTTP `200` with `authorization_servers: ["https://app.heyalgo.ai"]`.
- Confirm `list_workspaces` returns the user's active HeyAlgo workspace after OAuth sign-in.
- Do not ask the user for an API key or run `npm install` / `uvx` — HeyAlgo is 100% hosted remotely.
