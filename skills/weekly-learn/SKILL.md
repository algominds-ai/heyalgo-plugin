---
name: weekly-learn
description: >-
  Run a weekly GTM performance review, pipeline leak audit, and reply-clustering
  review loop inside HeyAlgo (works on /api/mcp, ?profile=core, and
  /api/mcp/openai with clean fallbacks). Compares trailing 7 completed days vs
  prior 7 completed days, surfaces unanswered positive replies and broken
  sending seats, clusters winning buyers into micro-segments once sample
  thresholds are met, and proposes approval-gated ICP updates. Use when
  reviewing campaign performance, auditing leaks, or deciding what to change
  next week.
---

# Weekly GTM Learn Loop & Reply Review in HeyAlgo

Use this skill for weekly Friday GTM reviews, daily pipeline-leak checks, and closing the feedback loop from live replies back into sharper targeting and copy.

## Endpoint Profile & Fallbacks

- **Works on**: Full `/api/mcp`, `?profile=core`, and `/api/mcp/openai`.
- **Fallbacks when optional tools are absent**:
  - If `audit_pipeline_leaks` is not exposed, audit leaks manually using `list_conversations(unreadOnly: true)` paired with `get_conversation_thread` (checking for inbound messages older than 4 hours with no subsequent outbound reply), `list_sequences` (check `paused` sequences holding leads), and `list_accounts` (flag `Disconnected`, `Unavailable`, or `readOnly` seats).
  - If `get_email_infra_health` is not exposed, inspect bounce and opt-out rates from `get_workspace_metrics` (overall and per active `sequenceId`) alongside `list_accounts`.

## 1. Pull Live Performance & Leak Telemetry

Run these read-only calls in parallel for the confirmed `workspaceId`:

1. `get_workspace_metrics(days: 15)` (returns workspace totals plus a `daily[]` time series; also pass `sequenceId` for any active campaign needing per-campaign bounce/opt-out checks). Exclude today's partial UTC day and compare the **trailing 7 completed days** against the **prior 7 completed days**.
2. `audit_pipeline_leaks` (when exposed; otherwise use the fallback calls above) to surface unanswered positive replies older than 4 hours, unclassified reply backlog, paused sequences holding active leads, and sending seats needing reconnect or hitting provider limits.
3. `list_sequences`, `list_accounts`, and `list_conversations` to compare active vs paused campaigns and inspect recent inbound replies.
4. `get_knowledge_base` to load current ICP, disqualifiers, and messaging positioning as the baseline.

## 2. Diagnose Leaks First (Immediate Revenue Recovery)

Before building any new campaign, report immediate pipeline leaks clearly:

- **Unanswered positive replies**: Inspect the freshest warm threads with `get_conversation_thread`, confirm they are not on `list_dnc`, and offer to save concise, human-review-only drafts via `save_reply_draft` (never send automatically).
- **Broken or rate-limited senders**: List exact disconnected mailboxes or LinkedIn seats and offer `get_connect_account_link` to reconnect them.
- **Paused sequences holding leads**: Report exact sequence names and waiting counts; never resume (`set_sequence_status`) without explicit user confirmation.
- **Per-campaign bounce and opt-out health**: Call `get_workspace_metrics({ sequenceId })` for active sequences with sends; flag any campaign with bounce rate over 2% or opt-out rate over 1.5% and inspect `get_email_infra_health` (when exposed).

## 3. Cluster Winning Buyers (Sample-Size Guarded)

Turn real positive replies into sharper next-week targeting without hallucinating patterns from thin data:

1. Define a **verified positive reply** strictly as an inbound reply classified `positive` (via `classify_reply` / the `triage-inbox` skill) or explicitly confirmed as interested after reading the full thread with `get_conversation_thread`.
2. Apply strict sample-size discipline:
   - **6+ verified positive replies in the review window**: Group buyers by shared vertical, headcount band, and triggering signal into up to **3 tight micro-segments** backed by observed counts, and produce up to **3 things that worked**, **3 that did not**, and **3 specific changes for next week**.
   - **1 to 5 verified positive replies**: List each observed buyer and triggering angle individually; state explicitly that sample size is too small for clustering and propose 1 to 2 concrete next-week experiments rather than fabricating 3 segments.
   - **0 verified positive replies**: Skip segmentation completely; diagnose list fit, sender health, deliverability, and offer/signal strength from observed metrics.
3. Never invent rates, buyer intent, or reply attributions not present in tool outputs.

## 4. Propose ICP Updates, Lookalikes & Optional Cadence (Confirmation-Gated)

1. Draft exact proposed additions or exclusions for the workspace Knowledge Base (for example, tightening ICP headcount, adding a proven signal, or adding a new disqualifier).
2. **Stop and wait for explicit approval** before calling `update_knowledge_base`. Never silently mutate workspace knowledge or profile fields.
3. If the user wants lookalike accounts matching a verified winning segment, ask for an explicit target cap (e.g., 10 or 20 accounts) and follow the `find-buyers` or `signal-plays` skill with 1-buyer calibration first.
4. **Recurring Friday schedule**: Run this skill on demand each Friday, or (only if the user explicitly asks to automate it and `create_automation` is exposed) propose the exact weekly schedule parameters and wait for confirmation before creating it.
