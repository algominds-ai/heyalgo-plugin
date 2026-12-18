---
name: build-campaign
description: >-
  Draft a compliant outreach campaign in HeyAlgo from an approved buyer list
  (works on /api/mcp, ?profile=core, and /api/mcp/openai). Locks a Strategy
  Brief and closed claim set, runs an Anti-AI-Slop Copy QC Gate, enforces
  compliant opt-outs, sending schedules, and review mode, verifies template
  variables and launch blockers via get_sequence, and waits for explicit user
  confirmation before publishing. Use when the user wants to create, edit,
  review, or launch an outbound campaign.
---

# Build a Compliant Campaign in HeyAlgo

Follow this workflow when designing, editing, reviewing, or launching an outreach sequence (supported across `/api/mcp`, `?profile=core`, and `/api/mcp/openai`; Telnyx SMS steps apply only on `/api/mcp` or `?profile=outreach`).

1. **Inspect channels, Gmail consent rules, schedules, and audience list**:
   - Call `list_accounts` and `list_schedules` (plus `get_telephony_status` and `get_sms_reply_agent` only when exposed and SMS is requested).
   - **Choosing the right email sender for cold vs opted-in outreach**:
     - Per Privacy Policy §26.7, commercial Gmail sends require explicit prior recipient consent. For **cold B2B outbound without prior opt-in**, select a connected **Outlook / Microsoft 365** mailbox or **pre-warmed sending domain** (or LinkedIn) instead of Gmail.
     - If **only Gmail** is connected for a cold campaign, explain the consent limit clearly, offer to connect Outlook (`get_connect_account_link(provider: "microsoft")`), quote pre-warmed sending domains (`quote_prewarmed_bundle`, when exposed), or pivot to LinkedIn, and keep any email sequence strictly in `draft` status until a compliant sender is connected.
     - On connected Gmail accounts used for opted-in/warm outreach, check `canSend` and `readOnly`: if `readOnly: true` / `canSend: false`, share its `reconnectUrl` or call `get_connect_account_link(provider: "gmail")` so the user can authorize `gmail.send` in their browser (and share `https://heyalgo.ai/university/certifications#fix-google-calendar-oauth` if Google OAuth prompts stall).
   - If `list_schedules` returns no sending schedule, call `create_schedule` (weekdays, recipient business hours) before wiring sequence settings.
   - Call `list_lists` if no list ID was provided, then call `get_list_rows` to inspect exact `templateVariables`, custom columns, recipient count, and `onDnc` status.
2. **Lock Strategy Brief & Closed Claim Set before writing copy**:
   - State a brief 5-line Strategy Brief before drafting: **ICP & role**, **Audience register/tone**, **Buyer awareness level**, **Verified trigger anchor**, and **Single low-friction CTA** (goal is a reply, not a calendar booking in step 1).
   - **Closed claim set**: Treat workspace knowledge (`get_knowledge_base`) and verified row evidence as closed context. Never invent unsupplied metrics, ROI guarantees, customer outcomes, or contents of an offered artifact beyond what the user supplied.
3. **Run the Anti-AI-Slop Copy QC Gate on every step**:
   - **Length caps** (excluding any standalone opt-out line or postal footer): Step 1 under **80 words**; follow-up steps under **60 words**; every sentence under **20 words**; lowercase 2-to-4-word subject line; one idea and one CTA per email.
   - Strip machine-writing tells and stale sales cliches from **every** step (first touch and all follow-ups) before saving:
     - No forced lists of three for rhythm.
     - No mirrored contrasts (`it is not X, it is Y`, `less about X and more about Y`).
     - No self-answered rhetorical questions or dramatic verb-less fragments.
     - No speculation dressed as insight (`likely showed you`, `no doubt`, `I imagine`).
     - No filler transitions (`here is the thing`, `it is worth noting`, `that means`), inflated buzzwords (`delve`, `leverage`, `robust`, `streamline`, `landscape`, `unlock`), stale cold-email cliches (`quick question`, `I noticed`, `just following up`, `circle back`, `curious if`), fake flattery (`hope this finds you well`), hype exclamation marks, or em dashes.
   - Show 2 to 3 filled-in lead examples in chat so the user can read them aloud before activating anything.
4. **Draft the sequence with compliant opt-outs and review mode**:
   - Call `create_sequence` attached to the People list (optionally pass `timezone`).
   - Build steps with `add_sequence_step`:
     - **Step 1 (`email`):** Plain-text personalized opener (`sendAsHtml: false`, `allowLinks: false`, `threadMode: "new"`, zero promotional/booking URLs or bare domains in body copy, zero `cc`/`bcc`).
     - **Compliant opt-out handling (never skip opt-out)**:
       - **Recommended when US CAN-SPAM applies:** Enable `includeUnsubscribeFooter: true` (which appends HeyAlgo's server-managed unsubscribe link, physical sender postal address, and `List-Unsubscribe` headers while `allowLinks: false` continues blocking promotional or booking links inside the message body).
       - **Plain-text opt-out alternative (100% link-free body):** Include a clear plain-text opt-out line at the end (e.g., *"Reply 'no thanks' and I will take you off my list."*), and include a valid physical postal address wherever CAN-SPAM requires one.
     - **Wait (`wait`):** 2-3 days (`waitDays: 2`).
     - **Optional Branch (`condition`):** Only if requested and supported by the connected profile (`/api/mcp` or `?profile=outreach`), branch on `check: "has_phone"` when a compliant Telnyx SMS line is active:
       - `branch: "yes"` -> `sms` step (short, conversational text, zero cold links, `appendOptOutFooter: true`).
       - `branch: "no"` -> email follow-up (or blank `linkedin_invite` with `config: {}` only when LinkedIn tools are exposed and requested).
     - **Follow-up (`email`):** `threadMode: "reply"` in the same thread after a wait, passing the same `<60-word` and Anti-AI-Slop QC Gate.
   - **Template variables:** Use ONLY exact display names returned by `get_list_rows.templateVariables` (`{{First name}}`, `{{Name}}`, `{{Company}}`, `{{Email}}`, `{{LinkedIn}}`, plus exact custom column names). Never use camelCase (`{{firstName}}`) or unlisted variables.
5. **Wire senders, schedule, and default to human review**:
   - Call `update_sequence_settings` to attach `accountIds`, `scheduleId` (from `list_schedules` or `create_schedule`), and `reviewMode: "every_message"` (only set `reviewMode: "none"` if the user explicitly requests unreviewed sending). Attach `phoneConnectionIds` only when SMS steps are explicitly requested and compliant lines are active.
   - Never enable automatic Reply Agent sending (`campaignMode: "automatic"`, `enableAllActiveCampaigns`, or `autoSend: true`) without a separate explicit user request.
6. **Pre-flight verify & render the Campaigns preview**:
   - Always call `get_sequence` after adding or editing steps. Inspect BOTH `issues` and `warnings`, resolve blockers, and present the draft summary (exact list name, recipient count, channels, senders, schedule, opt-out mode, and review mode).
7. **Check billing & require fresh confirmation before publishing or deleting**:
   - Call `get_billing_status` before proposing launch.
   - Never call `set_sequence_status(action: "publish" | "resume")`, `approve_sequence_drafts`, `archive_sequence`, `delete_sequence`, or `remove_sequence_step` without first showing the exact targets and receiving explicit user confirmation.
   - If `canLaunch` is `false` or `publish` returns `billing_required`, stop and explain what is blocked. Only generate a checkout link if the user explicitly asks to subscribe and the tool is exposed. Never poll `get_billing_status` in a loop: wait until the user reports checkout is complete, check `get_billing_status` once, and obtain fresh confirmation before publishing.
