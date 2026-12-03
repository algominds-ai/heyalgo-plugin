---
name: triage-inbox
description: >-
  Inspect HeyAlgo Master Inbox replies across email, LinkedIn, and SMS,
  classify prospect sentiment, draft warm booking or objection-handling
  responses, and export redacted Win Proof Cards. Use when the user asks to
  check replies, triage their inbox, or draft follow-ups.
---

# Triage Master Inbox Replies in HeyAlgo

Follow this workflow when managing prospect replies:

1. **Load the Master Inbox Signal Pulse**:
   - Call `list_conversations` (pass `unreadOnly: true` when the user asks for unread replies) to render the sentiment heatbar and live conversation list.
2. **Read full thread context**:
   - Call `get_conversation_thread` for the selected prospect to review the full message history, contact warnings (opt-out, bounce, do-not-contact), and sender account context.
   - Never draft or send follow-ups to opted-out or do-not-contact prospects.
3. **Classify and draft**:
   - Update reply categories with `classify_reply` (`positive`, `objection`, `out_of_office`, `not_interested`, `referral`) using the inbound `replyId`.
   - Save concise, human-sounding drafts with `save_reply_draft` (direct booking links are appropriate only after a positive reply).
4. **Respect send confirmation**:
   - Always save replies as drafts first unless the user explicitly instructs you to send immediately.
