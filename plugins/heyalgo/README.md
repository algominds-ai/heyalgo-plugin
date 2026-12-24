# HeyAlgo Plugin (Agent Plugins v1.0.0)

Official Agent Plugins v1.0.0 package for **HeyAlgo** (`ai.heyalgo/mcp`).

## What it includes

- **Hosted Remote MCP Server** (`https://app.heyalgo.ai/api/mcp`, Streamable HTTP): OAuth 2.1 + PKCE with RFC 7591 Dynamic Client Registration (no static API keys required).
- **8 GTM Agent Skills**:
  - `find-buyers`: research in-market B2B buyers with dated public buying signals.
  - `first-buyer-pack`: 10-beat ICP discovery and buyer-fit calibration workflow.
  - `signal-plays`: run one of 12 signal-based plays, proving one buyer before scaling.
  - `build-campaign`: draft plain-text outreach sequences in paused review mode.
  - `triage-inbox`: classify prospect replies, enforce Do-Not-Contact suppression, and save unsent reply drafts.
  - `prep-and-close`: write pre-call briefs, follow-ups from pasted call notes, and no-show recovery drafts.
  - `weekly-learn`: review the week, surface missed replies, and propose ICP updates for approval.
  - `phone-and-voice`: telephony compliance and consent-gated voice/SMS workflows.

## Safety & Compliance

- Outbound sequences default to paused review mode requiring explicit human approval before any live send.
- Server-side Do-Not-Contact (DNC) suppression across emails and domains; B2B contact opt-out or erasure anytime via `eddie@heyalgo.ai`.
- Requires a HeyAlgo account (free to start with 15,000 research credits; paid plans for higher volume).

Official Claude Directory (1-click): https://claude.ai/directory/heyalgo-ai | Docs: https://heyalgo.ai/mcp | Privacy: https://heyalgo.ai/privacy
