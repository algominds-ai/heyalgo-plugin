---
name: prep-and-close
description: >-
  Write pre-call research briefs, pull objections and next steps out of call
  notes the user pastes, draft demo no-show recoveries, and reopen closed-lost
  deals with HeyAlgo. Reads the user's calendar and pipeline when the connected
  endpoint exposes those tools and asks the user otherwise. Keeps every
  outbound message as an unsent draft. Use when preparing for sales calls,
  following up after a call, winning back no-shows, or reactivating lost
  deals.
---

# Call Prep, Post-Call Follow-Up & Deal Recovery in HeyAlgo

Use this skill to prepare calls and follow up on them without sending anything unapproved.

## What Depends on the Connected Endpoint

Calendar and pipeline reading is not available on every endpoint, so check your tool list first:

- If `check_calendar_schedule` is not exposed, ask the user for the prospect, company, and time (or look for recent booking replies via `list_conversations`).
- If `list_pipeline_deals` is not exposed, use `list_conversations` + `get_conversation_thread` + `list_lists` for context.
- Call recordings and deal updates are not available through these tools. Ask the user to paste the call notes or transcript, and present suggested deal updates in chat for the user to enter.

## 1. Pre-Call Research Brief

When the user asks to prep for today's or tomorrow's calls (or a named prospect):

1. Call `check_calendar_schedule` (when exposed) to list upcoming meetings on the user's own connected calendar. (If unavailable, confirm the prospect list directly with the user.)
2. For each target prospect, check existing context in parallel:
   - `list_conversations` + `get_conversation_thread` for past email, LinkedIn, or SMS history.
   - `list_pipeline_deals` (when exposed) for stage, deal value, and notes.
   - `web_search` for fresh `<45-day` company news, hiring, or leadership moves.
3. Produce a tight, scannable brief:
   - **Who they are**: Name, role, company, headcount, location, and clickable source URLs.
   - **Why they booked**: Exact trigger or reply thread summary (in their own words, zero invented intent).
   - **3 sharp questions to ask**: Grounded in observed facts and potential gaps.
   - **1 target outcome**: Concrete next step for the call.
4. Return the brief in chat.

## 2. Post-Call Objection Extraction & Follow-Up Draft

When the user asks to turn a completed call into a follow-up or proposal input:

1. Read the transcript or notes the user pastes. If there are none, ask for them; never reconstruct a call from memory.
2. Extract:
   - **Top 3 buyer objections** quoted directly in the buyer's own words.
   - **Agreed scope, timeline, and open commitments** (never invent pricing, dates, or deliverables not stated on the call).
   - **Exact next step** owned by each side.
3. Only if the user asks for a follow-up draft, check `list_conversations` for an existing inbox thread and call `save_reply_draft` (or return the ready-to-paste draft in chat if no Master Inbox thread exists). Never send automatically.
4. Suggest the pipeline stage and note in chat. The user makes the change.

## 3. Demo No-Show & Missed-Link Recovery

When a prospect misses a booked call or messages that they did not receive a meeting link:

1. Check `list_dnc` first (never draft to opted-out or DNC contacts) and inspect `list_conversations` + `get_conversation_thread` if a thread exists.
2. Gather two real replacement times and the booking URL before drafting:
   - **Replacement slots**: Check open availability via `check_calendar_schedule` (when exposed) to propose 2 open slots in the prospect's timezone; if calendar availability is unavailable, ask the user for 2 open times or leave clear bracketed placeholders (`[Slot 1]`, `[Slot 2]`).
   - **Booking link**: Read `get_reply_agent_settings` (or `get_knowledge_base`) for a saved booking link; if none is stored, omit the link or ask the user for it rather than inventing one.
3. Write a direct, low-ego 2-to-3-line recovery message (plain words, zero em dashes):
   - Acknowledge the missed slot plainly (own any link mix-up directly without excuses).
   - Reference what they booked to discuss in one short clause.
   - Offer the 2 concrete replacement times plus the verified booking link (if present).
4. **Delivery path**:
   - If the prospect has an existing Master Inbox thread (`recordId` + `accountId` from `get_conversation_thread`), save the unsent draft via `save_reply_draft` for human review.
   - If the booking was **calendar-only** (no existing Master Inbox thread), return the ready-to-send recovery message directly in chat with recipient email and subject so the user can send it manually (or ask if they want to add the contact to a list first).

## 4. Closed-Lost Reactivation

When reactivating deals lost within the last 3 to 12 months:

1. Pull past context (`get_conversation_thread`, `list_pipeline_deals` when exposed, or deal notes from the user) to identify the real reason the deal stalled (timing, budget, incumbent contract, missing feature).
2. Run `web_search` for a verified `<45-day` change at the account (new funding, leadership change, hiring surge, new product launch) that directly connects to the original blocker.
3. Discard accounts with no real change or on `list_dnc`.
4. Present matching accounts in chat first; only draft objection-aware re-openers (`save_reply_draft` for existing threads, or a review-mode draft sequence via the `build-campaign` skill) when explicitly requested.
