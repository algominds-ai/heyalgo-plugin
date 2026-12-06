---
name: build-campaign
description: >-
  Build a 4-channel omnichannel outreach campaign (Email, LinkedIn, Telnyx SMS,
  and AI Voice follow-up) in HeyAlgo from a buyer list, wire human-fast Reply
  Agent settings, verify template variables and deliverability guardrails, and
  open the interactive Outreach Flow Blueprint and Pipeline Simulator. Use when
  the user wants to create, edit, review, or launch an outbound campaign.
---

# Build a 4-Channel Omnichannel Campaign in HeyAlgo

Follow this workflow when designing, editing, reviewing, or launching an outreach sequence:

1. **Inspect channels, Gmail send readiness, Reply Agent, and audience list**:
   - Call `list_accounts` (connected Gmail, Outlook, LinkedIn accounts), `get_telephony_status` (active Telnyx SMS/voice lines and compliance state), and `get_sms_reply_agent` (human-fast SMS booking automation).
   - Check `canSend` and `readOnly` on every Gmail sender in `list_accounts`: if Gmail is connected read-only (`readOnly: true` / `canSend: false`), share its `reconnectUrl` or call `get_connect_account_link(provider: "gmail")` so the user grants `gmail.send` before launching email steps (and share `https://heyalgo.ai/university/certifications#fix-google-calendar-oauth` if Google OAuth prompts stall).
   - Call `list_lists` if no list ID was provided, then call `get_list_rows` to inspect exact `templateVariables`, custom columns, and whether leads have emails, LinkedIn URLs, and reachable `record.phone` values.
2. **Draft the omnichannel sequence**:
   - Call `create_sequence` attached to the People list (optionally pass `timezone`).
   - Build a clean branching graph with `add_sequence_step`:
     - **Step 1 (`email`)**: Plain-text personalized opener (`threadMode: "new"`, zero links/domains, zero `cc`/`bcc`).
     - **Wait (`wait`)**: 2–3 days (`waitDays: 2`).
     - **Branch (`condition`)**: `check: "has_phone"` when the workspace has or plans Telnyx SMS lines:
       - `branch: "yes"` -> `sms` step (short, conversational, human-sounding text; keep `appendOptOutFooter: true` for cold SMS).
       - `branch: "no"` -> `linkedin_invite` (MUST have empty `config: {}` — blank connection invites only; never pass `body`, `inviteNote`, or `subject`!), followed by `condition` (`check: "invite_accepted"`, `withinDays: 5`) -> `branch: "yes"`: `linkedin_message`.
     - **Follow-up (`email`)**: `threadMode: "reply"` in the same thread after a wait.
   - **Template variables**: Use ONLY exact display names returned by `get_list_rows.templateVariables` — built-ins `{{First name}}`, `{{Name}}`, `{{Company}}`, `{{Email}}`, `{{LinkedIn}}`, plus your custom column names (`{{Buying Signal}}`, `{{Personalized Opener}}`). Never use camelCase (`{{firstName}}`) or unlisted variables (`{{Title}}`, `{{Last name}}`, `{{Full name}}`).
3. **Wire senders, SMS lines, and review mode**:
   - Call `update_sequence_settings` to attach `accountIds` (connected email/LinkedIn accounts), `phoneConnectionIds` (active Telnyx SMS lines with optional `dailyLimit`), `scheduleId`, `reviewMode` (`"every_message"`, `"ai_written"`, or `"none"`), and `replyRule`.
   - If the campaign uses SMS, confirm `get_sms_reply_agent` is configured with natural human pacing (90–210s pre-booking, 120–270s post-booking) and the workspace's booking link so replies convert fast into booked calls.
4. **Pre-flight verify & render the Blueprint**:
   - Always call `get_sequence` after adding or editing steps. Inspect BOTH `issues` (blocking errors like missing senders, unknown variables, or `cc`/`bcc`) AND `warnings` (such as cold email links/domains that would hold drafts in review). Resolve every blocker and confirm the interactive **Outreach Flow Blueprint** renders cleanly.
5. **Check billing & confirm before publishing**:
   - Call `get_billing_status` and present a concise launch summary (list size, channels, senders/lines, review mode, Reply Agent state).
   - Never call `set_sequence_status(action: "publish")` without explicit user confirmation. If `publish` returns `billing_required`, show `checkoutUrl` so the user can subscribe in their browser, then poll `get_billing_status` every 5 seconds until `canLaunch` is `true` before retrying.
