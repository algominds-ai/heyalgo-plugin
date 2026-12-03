---
name: triage-inbox
description: >-
  Inspect HeyAlgo replies across Email, LinkedIn, Telnyx SMS, and AI Voice
  calls, classify prospect sentiment, draft warm booking or objection-handling
  responses, tune the human-fast SMS Reply Agent, and export redacted Win Proof
  Cards. Use when the user asks to check replies, triage their inbox, review
  SMS reply threads, or draft follow-ups.
---

# Triage Omnichannel Replies & Reply Agents in HeyAlgo

Follow this workflow when reviewing prospect replies across every HeyAlgo channel:

1. **Load the unified Master Inbox & phone threads**:
   - Call `list_conversations` (pass `unreadOnly: true` when asked for unread replies) to inspect email and LinkedIn replies and render the **Master Inbox Signal Pulse**.
   - Also check `list_sms_reply_threads` (active SMS Reply Agent booking threads), `list_phone_inbox` (inbound/outbound SMS & call inbox), and `list_ai_voice_calls` (recent AI voice call outcomes and transcripts) when the workspace uses phone/SMS.
2. **Read full thread context & honor restrictions**:
   - Call `get_conversation_thread` for selected email/LinkedIn threads to inspect full message history, sender identity, and contact flags (opt-out, bounce, DNC).
   - Call `get_ai_voice_call` for any voice call needing transcript/outcome review.
   - Never draft or send follow-ups to opted-out, stopped, or DNC prospects; suppress SMS opt-outs immediately via `manage_phone_dnc(action: "suppress")`.
3. **Classify, draft, and convert warm replies into booked calls**:
   - Update intent labels with `classify_reply` (`positive`, `objection`, `out_of_office`, `not_interested`, `referral`) using the inbound `replyId`.
   - Save concise, human-sounding booking or objection-handling responses with `save_reply_draft` (direct booking links belong here once a prospect replies positively).
   - If the user wants faster hands-free SMS booking, inspect `get_sms_reply_agent` and tune persona, tone, qualification prompt, booking link, or human-fast pacing (`preBookingMinSec: 90`, `preBookingMaxSec: 210`, `postBookingMinSec: 120`, `postBookingMaxSec: 270`) via `update_sms_reply_agent`.
4. **Confirm before live sends or enabling auto-send**:
   - Keep replies as drafts (`save_reply_draft`) and keep Reply Agent `autoSend: false` until the user explicitly instructs you to send live or enable autonomous sending.
