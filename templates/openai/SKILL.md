---
name: heyalgo
description: >-
  Connect and operate the 52-tool non-commerce HeyAlgo MCP server
  (https://app.heyalgo.ai/api/mcp/openai) in ChatGPT and Codex over OAuth 2.1.
  Research B2B buying signals, manage People and Companies lists, verify work
  emails on separate request, draft outreach sequences with clear opt-outs and
  review mode, and triage Master Inbox replies.
---

# HeyAlgo for ChatGPT & Codex

Operate the user's HeyAlgo workspace safely over the 52-tool non-commerce OpenAI Directory MCP endpoint (`https://app.heyalgo.ai/api/mcp/openai`).

## Server Capabilities Disclosure

Tools on `/api/mcp/openai` can:
- **Read & Research:** Inspect workspaces, knowledge base, member profile, schedules, DNC entries, accounts, lists, sequences, inbox threads, metrics, and read-only billing eligibility (`list_workspaces`, `get_knowledge_base`, `list_dnc`, `list_accounts`, `get_billing_status`, `web_search`, `enrich_email`, `list_lists`, `get_list_rows`, `list_sequences`, `get_sequence`, `get_sequence_review_queue`, `list_conversations`, `get_conversation_thread`, `get_workspace_metrics`).
- **Create & Edit:** Update workspace knowledge base/profile on explicit user request, manage DNC entries, create/rename lists and columns, upsert leads, create/duplicate/rename draft sequences and steps, organize inbox labels, and save unsent reply drafts (`save_reply_draft`).
- **Send & Publish (explicit confirmation required):** Publish, resume, or pause sequences (`set_sequence_status`), approve or skip queued drafts (`approve_sequence_drafts`, `skip_sequence_draft`), and update Reply Agent settings (`update_reply_agent_settings`).
- **Delete & Archive (explicit target preview & confirmation required):** Delete lists, remove list rows, remove sequence steps, archive or delete sequences, delete schedules, remove DNC entries, and discard reply drafts (`delete_list`, `remove_list_rows`, `remove_sequence_step`, `archive_sequence`, `delete_sequence`, `delete_schedule`, `remove_dnc_entry`, `discard_reply_draft`).
- **No commerce or telephony:** `/api/mcp/openai` exposes zero checkout links, credit purchases, domain/mailbox purchases, SMS/voice tools, automations, or dynamic catalog meta-executors.

## Business Contact Data Sources, Legal Basis & Opt-Out

- **Data sources:** Public company websites and public web sources (`web_search`), customer-provided lists/CRMs, and workspace-configured B2B enrichment providers (e.g., BetterContact via `enrich_email`).
- **Legal basis:** The workspace customer acts as controller relying on B2B legitimate interests (UK/EU GDPR Art. 6(1)(f) with LIA) or explicit prior recipient consent where required (including prior opt-in consent before commercial Gmail sends per https://heyalgo.ai/privacy §26.7); Algominds acts as processor and limited DNC/suppression controller.
- **How a listed person opts out or requests removal:** Any listed person may object, opt out, or request removal free of charge anytime by emailing `eddie@algominds.ai` or `contact@algominds.ai`, or by replying to opt out (enforced via `list_dnc` and `add_dnc_entries`).

## Core Safety Rules

1. **No silent conversation capture:** Never copy chat history, memory, or summaries into HeyAlgo automatically. Call `update_knowledge_base` or `update_member_profile` only when the user explicitly asks to save specific fields.
2. **Preview first, separate capped confirmations:** Start buyer research with one verified buyer in chat (`web_search` + `list_dnc`) without saving or enriching. Wait for separate explicit requests (with stated target counts) before calling `create_list`, `add_leads_to_list`, or `enrich_email`.
3. **Cold outreach opt-outs & review mode:** Write plain-text cold emails without cold links and always include a clear opt-out mechanism (`includeUnsubscribeFooter: true` or explicit plain-text reply-to-opt-out line). Set `reviewMode: "every_message"` on draft sequences unless the user explicitly asks otherwise, and verify via `get_sequence`.
4. **Confirm before send, publish, delete, or automatic replies:** Always show the exact target list, recipient count, senders, or records to be deleted/published and wait for an explicit yes before calling `set_sequence_status(publish|resume)`, `approve_sequence_drafts`, `update_reply_agent_settings(automatic)`, `delete_list`, `remove_list_rows`, `delete_sequence`, `archive_sequence`, `remove_sequence_step`, `delete_schedule`, or `discard_reply_draft`.
5. **Honor opt-outs immediately:** When a prospect asks to opt out in Master Inbox, suppress them right away with `add_dnc_entries` and never draft follow-ups to them.
