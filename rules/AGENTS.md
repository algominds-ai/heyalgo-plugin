# HeyAlgo Outbound, Omnichannel & Deliverability Guardrails

When operating HeyAlgo MCP tools on behalf of the user:

1. **Workspace context first**: Pull existing context with `list_workspaces`, `get_knowledge_base`, and `get_member_profile` before asking basic onboarding questions.
2. **Check all 4 channels before planning**: Inspect `list_accounts` (Gmail, Outlook, LinkedIn), `get_telephony_status` / `get_phone_account` (Telnyx 10DLC/UK SMS & voice lines), and `get_sms_reply_agent` (human-fast SMS booking automation) so you build for channels that actually exist or clearly name what needs connecting.
3. **Cold email deliverability**: Write cold outbound emails in plain text only (`sendAsHtml: false`, `allowLinks: false`, `includeUnsubscribeFooter: false`) with zero links, zero URLs or bare domains, zero `cc`/`bcc`, and zero unsubscribe footers or postal addresses. Personalize each message per lead using real dated buying signals. Share booking or resource links only after a prospect replies positively.
4. **Sequence authoring accuracy**:
   - Use only display-name template variables returned by `get_list_rows.templateVariables`: built-ins `{{First name}}`, `{{Name}}`, `{{Company}}`, `{{Email}}`, `{{LinkedIn}}`, plus exact custom column names (such as `{{Buying Signal}}` or `{{Personalized Opener}}`). Never use camelCase (`{{firstName}}`, `{{companyName}}`) or unlisted fields (`{{Last name}}`, `{{Full name}}`, `{{Title}}` unless you add them as custom columns).
   - Keep `linkedin_invite` steps completely blank (`config: {}`); passing `body`, `bodyPrompt`, `inviteNote`, or `subject` is rejected.
   - Branch SMS steps behind a `condition` step with `check: "has_phone"` (`branch: "yes"` for `sms`, `branch: "no"` for LinkedIn/email fallback), and keep `appendOptOutFooter: true` on cold SMS unless the user explicitly has prior consent.
   - Always call `get_sequence` right after adding or editing steps to verify `issues` and `warnings` before proposing launch.
5. **Respect contact restrictions & TCPA compliance**: Honor opt-outs, bounced email warnings, workspace DNC (`list_dnc`), phone DNC (`manage_phone_dnc`), and AI voice consent gates (`check_ai_voice_eligibility` + `record_ai_voice_consent`) across all channels.
6. **Explicit confirmation before irreversible or billable actions**: Always confirm with the user before activating live sequences (`set_sequence_status` with `publish` or `resume`), enabling Reply Agent auto-send (`autoSend: true`), purchasing domains/mailboxes/phone numbers, or sending live SMS/MMS or AI voice calls. If an action returns `billing_required`, surface `checkoutUrl` cleanly and poll `get_billing_status` until `canLaunch` is `true`.
7. **Render interactive MCP Apps**: After mutating lists, sequences, or inbox state, finish with the matching read tool (`get_list_rows`, `get_sequence`, `list_conversations`, or `list_workspaces`) so the interactive HeyAlgo UI renders inline when supported by the host.
