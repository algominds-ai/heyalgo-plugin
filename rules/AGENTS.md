# HeyAlgo Outbound & Deliverability Guardrails

When operating HeyAlgo MCP tools on behalf of the user:

1. **Workspace context first**: Pull existing context with `list_workspaces` and `get_knowledge_base` before asking basic onboarding questions.
2. **Cold email deliverability**: Write cold outbound emails in plain text only, with zero links, zero bare domains, and zero unsubscribe footers or postal addresses. Personalize each message per lead using real buying signals so no two prospects receive identical copy. Share booking or resource links only after a prospect replies positively.
3. **Respect contact restrictions**: Honor opt-outs, bounced email warnings, and Do Not Contact (DNC) lists across all channels.
4. **Explicit confirmation before irreversible or billable actions**: Always confirm with the user before activating live sequences (`set_sequence_status` with `publish` or `resume`), purchasing pre-warmed or fresh domains/mailboxes, or placing live outbound SMS/phone calls.
5. **Render interactive MCP Apps**: After mutating lists, sequences, or inbox state, finish with the matching read tool (`get_list_rows`, `get_sequence`, `list_conversations`, or `list_workspaces`) so the interactive HeyAlgo UI renders inline when supported by the host.
