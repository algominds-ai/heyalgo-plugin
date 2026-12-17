---
name: prep-and-close
description: >-
  Run pre-call research briefs, post-call objection extraction, demo no-show
  recovery drafts, and closed-lost reactivation inside HeyAlgo (uses native
  calendar, call recording, pipeline, and chat-surface tools on full /api/mcp
  when exposed, with clean fallbacks on ?profile=core and /api/mcp/openai).
  Keeps all outbound messages as unsent drafts until explicitly approved. Use
  when preparing for upcoming sales calls, reviewing a recorded call, winning
  back no-shows, or reactivating lost deals.
---

# Call Prep, Post-Call Follow-Up & Deal Recovery in HeyAlgo

Use this skill to move warm replies and booked conversations to closed revenue without sending anything unapproved.

## Endpoint Profile & Fallbacks

- **Full native workflow**: Full `/api/mcp` exposes `check_calendar_schedule`, `review_recorded_call`, `list_pipeline_deals`, `manage_pipeline_deal`, and `deliver_to_chat_surface` when enabled on the workspace.
- **Lean profile fallbacks (`?profile=core` or `/api/mcp/openai`)**:
  - If `check_calendar_schedule` is not exposed, ask the user for the prospect name(s)/company/time (or inspect recent booking replies via `list_conversations`).
  - If `review_recorded_call` is not exposed, ask the user to paste the call notes or transcript.
  - If `list_pipeline_deals` / `manage_pipeline_deal` are not exposed, use `list_conversations` + `get_conversation_thread` + `list_lists` for context and present recommended CRM updates in chat.
  - If `deliver_to_chat_surface` is not exposed, return the formatted brief directly in chat.

## 1. Pre-Call Research Brief

When the user asks to prep for today's or tomorrow's calls (or a named prospect):

1. Call `check_calendar_schedule` (when exposed) to inspect upcoming meetings, and immediately flag any declined invites, missing attendees, or unconfirmed reschedules. (If unavailable, confirm the prospect list directly with the user.)
2. For each target prospect, check existing context in parallel:
   - `list_conversations` + `get_conversation_thread` for past email, LinkedIn, or SMS history.
   - `list_pipeline_deals` (when exposed) for stage, deal value, and notes.
   - `web_search` for fresh `<45-day` company news, hiring, or leadership moves.
3. Produce a tight, scannable brief:
   - **Who they are**: Name, role, company, headcount, location, and clickable source URLs.
   - **Why they booked**: Exact trigger or reply thread summary (in their own words, zero invented intent).
   - **3 sharp questions to ask**: Grounded in observed facts and potential gaps.
   - **1 target outcome**: Concrete next step for the call.
4. Only send the brief to Slack, Microsoft Teams, or iMessage (`deliver_to_chat_surface`, when exposed) if the user explicitly asks to deliver it to a named channel or surface.

## 2. Post-Call Objection Extraction & Follow-Up Draft

When the user asks to turn a completed call into a follow-up or proposal input:

1. Call `review_recorded_call` (when exposed) to pull the recorded transcript and notes, or read the transcript/notes pasted by the user.
2. Extract:
   - **Top 3 buyer objections** quoted directly in the buyer's own words.
   - **Agreed scope, timeline, and open commitments** (never invent pricing, dates, or deliverables not stated on the call).
   - **Exact next step** owned by each side.
3. Only if the user asks for a follow-up draft, check `list_conversations` for an existing inbox thread and call `save_reply_draft` (or return the ready-to-paste draft in chat if no Master Inbox thread exists). Never send automatically.
4. Only update pipeline stage or notes (`manage_pipeline_deal`, when exposed) when the user confirms the stage change.

## 3. Demo No-Show & Missed-Link Recovery

When a prospect misses a booked call or messages that they did not receive a meeting link:

1. Check `list_dnc` first (never draft to opted-out or DNC contacts) and inspect `list_conversations` + `get_conversation_thread` if a thread exists.
2. Gather two real replacement times and the booking URL before drafting:
   - **Replacement slots**: Check open availability via `check_calendar_schedule` (when exposed) to propose 2 open slots in the prospect's timezone; if calendar availability is unavailable, ask the user for 2 open times or leave clear bracketed placeholders (`[Slot 1]`, `[Slot 2]`).
   - **Booking link**: Read `get_reply_agent_settings` (or `get_knowledge_base` / `get_workspace_snapshot` when exposed) for a saved booking link; if none is stored, omit the link or ask the user for it rather than inventing one.
3. Write a direct, low-ego 2-to-3-line recovery message (zero AI tropes, zero em dashes):
   - Acknowledge the missed slot plainly (own any link mix-up directly without excuses).
   - Reference what they booked to discuss in one short clause.
   - Offer the 2 concrete replacement times plus the verified booking link (if present).
4. **Delivery path**:
   - If the prospect has an existing Master Inbox thread (`recordId` + `accountId` from `get_conversation_thread`), save the unsent draft via `save_reply_draft` for human review.
   - If the booking was **calendar-only** (no existing Master Inbox thread), return the ready-to-send recovery message directly in chat with recipient email and subject so the user can send it manually (or ask if they want to add the contact to a list first).

## 4. Closed-Lost Reactivation

When reactivating deals lost within the last 3 to 12 months:

1. Pull past call context (`review_recorded_call`, `list_pipeline_deals`, `get_conversation_thread`, or user-supplied deal notes) to identify the real reason the deal stalled (timing, budget, incumbent contract, missing feature).
2. Run `web_search` for a verified `<45-day` change at the account (new funding, leadership change, hiring surge, new product launch) that directly connects to the original blocker.
3. Discard accounts with no real change or on `list_dnc`.
4. Present matching accounts in chat first; only draft objection-aware re-openers (`save_reply_draft` for existing threads, or a review-mode draft sequence via the `build-campaign` skill) when explicitly requested.
