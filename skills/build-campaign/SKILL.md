---
name: build-campaign
description: >-
  Draft a compliant outreach campaign in HeyAlgo from an approved buyer list.
  Agree a short strategy brief and the claims the copy may make, check every
  step for machine-sounding writing, set opt-outs, schedule, and review mode,
  verify template variables and launch blockers via get_sequence, and wait for
  explicit user confirmation before publishing. Use when the user wants to
  create, edit, review, or launch an outbound campaign.
---

# Build a Compliant Campaign in HeyAlgo

Follow this workflow when designing, editing, reviewing, or launching an outreach sequence. How far it can go depends on the connected endpoint, so check your tool list first:

- **`/api/mcp` and `?profile=outreach`:** the whole workflow, including Telnyx SMS steps.
- **`?profile=core`:** no schedule or `update_sequence_settings` tools. Draft the steps, then ask the user to set senders, schedule, and review mode in the HeyAlgo app before anything is published.
- **`/api/mcp/openai` and `/api/mcp/claude`:** paused email drafts only. The user reviews and publishes in the HeyAlgo app.

1. **Inspect channels, Gmail consent rules, schedules, and audience list**:
   - Call `list_accounts` and, when exposed, `list_schedules` (plus `get_telephony_status` and `get_sms_reply_agent` only when exposed and SMS is requested).
   - **Choosing the right email sender for cold vs opted-in outreach**:
     - Per Privacy Policy §26.7, commercial Gmail sends require explicit prior recipient consent. For **cold B2B outbound without prior opt-in**, select a connected **Outlook / Microsoft 365** mailbox or **pre-warmed sending domain** (or LinkedIn) instead of Gmail.
     - If **only Gmail** is connected for a cold campaign, explain the consent limit clearly, offer to connect Outlook (`get_connect_account_link(provider: "outlook")`), quote pre-warmed sending domains (`quote_prewarmed_bundle`, when exposed), or pivot to LinkedIn, and keep any email sequence strictly in `draft` status until a compliant sender is connected.
     - On connected Gmail accounts used for opted-in/warm outreach, check `canSend` and `readOnly`: if `readOnly: true` / `canSend: false`, share its `reconnectUrl` or call `get_connect_account_link(provider: "gmail")` so the user can authorize `gmail.send` in their browser (and share `https://heyalgo.ai/university/certifications#fix-google-calendar-oauth` if Google OAuth prompts stall).
   - If `list_schedules` returns no sending schedule, call `create_schedule` (weekdays, recipient business hours) before wiring sequence settings.
   - Call `list_lists` if no list ID was provided, then call `get_list_rows` to inspect exact `templateVariables`, custom columns, recipient count, and `onDnc` status.
2. **Agree the strategy brief and allowed claims before writing copy**:
   - State a 5-line strategy brief before drafting: **ICP & role**, **Audience register/tone**, **Buyer awareness level**, **Verified trigger anchor**, and **Single low-friction CTA** (goal is a reply, not a calendar booking in step 1).
   - **Allowed claims**: Treat workspace knowledge (`get_knowledge_base`) and verified row evidence as the only sources. Never invent unsupplied metrics, ROI guarantees, customer outcomes, or contents of an offered artifact beyond what the user supplied.
3. **Check the copy of every step**:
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
       - **Recommended when US CAN-SPAM applies:** Enable `includeUnsubscribeFooter: true` (which appends an unsubscribe link and `List-Unsubscribe` headers, plus the sender's postal address if the workspace has saved one; ask the user to add it in the HeyAlgo app if it is missing). Keep `allowLinks: false`: `get_sequence` then warns about any other link in the message body.
       - **Plain-text opt-out alternative (100% link-free body):** Include a clear plain-text opt-out line at the end (e.g., *"Reply 'no thanks' and I will take you off my list."*), and include a valid physical postal address wherever CAN-SPAM requires one.
     - **Wait (`wait`):** 2-3 days (`waitDays: 2`).
     - **Optional Branch (`condition`):** Only if requested and supported by the connected profile (`/api/mcp` or `?profile=outreach`), branch on `check: "has_phone"` when a compliant Telnyx SMS line is active:
       - `branch: "yes"` -> `sms` step (short, conversational text, zero cold links, `appendOptOutFooter: true`).
       - `branch: "no"` -> email follow-up (or blank `linkedin_invite` with `config: {}` only when LinkedIn tools are exposed and requested).
     - **Follow-up (`email`):** `threadMode: "reply"` in the same thread after a wait, under 60 words and through the same copy check.
   - **Template variables:** Use ONLY exact display names returned by `get_list_rows.templateVariables` (`{{First name}}`, `{{Name}}`, `{{Company}}`, `{{Email}}`, `{{LinkedIn}}`, plus exact custom column names). Never use camelCase (`{{firstName}}`) or unlisted variables.
5. **Wire senders, schedule, and default to human review**:
   - Call `update_sequence_settings` (when exposed) to attach `accountIds`, `scheduleId` (from `list_schedules` or `create_schedule`), and `reviewMode: "every_message"` (only set `reviewMode: "none"` if the user explicitly requests unreviewed sending). Attach `phoneConnectionIds` only when SMS steps are explicitly requested and compliant lines are active.
   - Never enable automatic Reply Agent sending (`campaignMode: "automatic"`, `enableAllActiveCampaigns`, or `autoSend: true`) without a separate explicit user request.
6. **Pre-flight verify & render the Campaigns preview**:
   - Always call `get_sequence` after adding or editing steps. Inspect BOTH `issues` and `warnings`, resolve blockers, and present the draft summary (exact list name, recipient count, channels, senders, schedule, opt-out mode, and review mode).
7. **Check billing & require fresh confirmation before publishing or deleting**:
   - Call `get_billing_status` before proposing launch.
   - Never call `set_sequence_status(action: "publish" | "resume")`, `approve_sequence_drafts`, `archive_sequence`, `delete_sequence`, or `remove_sequence_step` without first showing the exact targets and receiving explicit user confirmation. Where the publish tools are not exposed, hand the finished draft over for publishing in the HeyAlgo app.
   - If `canLaunch` is `false` or `publish` returns `billing_required`, stop and explain what is blocked. Only generate a checkout link if the user explicitly asks to subscribe and the tool is exposed. Never poll `get_billing_status` in a loop: wait until the user reports checkout is complete, check `get_billing_status` once, and obtain fresh confirmation before publishing.
