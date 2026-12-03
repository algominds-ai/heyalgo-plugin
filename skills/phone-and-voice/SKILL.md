---
name: phone-and-voice
description: >-
  Set up and operate HeyAlgo Telnyx SMS, the human-fast SMS Reply Agent
  (90-210s human cadence with live calendar booking), and LiveKit GPT-Live 1.1
  AI Voice calling with full 10DLC/UK compliance, TCPA consent, and DNC
  enforcement. Use when the user asks to set up SMS lines, configure the SMS
  reply agent, run SMS campaigns, or place/configure AI voice calls.
---

# Operate Telnyx SMS, Human-Fast SMS Reply Agent & AI Voice in HeyAlgo

Follow this workflow when setting up or running phone, SMS, and AI voice outreach in HeyAlgo:

1. **Audit telephony readiness & compliance first**:
   - Call `get_telephony_status`, `get_phone_account`, and `get_telephony_usage` to inspect terms acceptance, daily spend caps, US 10DLC brand/campaign or UK regulatory bundle status, and active `lines`/`connections`.
   - Call `get_sms_reply_agent` and `get_sms_growth_bridge_status` to inspect current SMS Reply Agent configuration and live metrics.
   - Never assume a phone line exists before checking; `get_ai_voice_settings` requires a real `connectionId` from `get_telephony_status` / `get_phone_account`.
2. **Provision compliant Telnyx lines (only with explicit confirmation)**:
   - Guide compliance in order: `accept_telephony_terms` -> `register_telephony_brand` + `register_telephony_campaign` (US 10DLC) or `register_uk_telephony_bundle` (UK) -> `sync_telephony_compliance`.
   - Search available inventory with `search_phone_numbers` (`countryCode`, optional `areaCode`), and confirm pricing and credits with the user before calling `buy_phone_number` or `configure_phone_line`.
3. **Configure the human-fast SMS Reply Agent**:
   - Inspect defaults with `get_sms_reply_agent` and tailor with `update_sms_reply_agent`:
     - Persona & human tone (`personaName`, `personaRole`, `systemPrompt`), company context, and booking CTA (`bookingLink` or live Google Calendar slot booking).
     - Proven human-fast response pacing: `preBookingMinSec: 90`, `preBookingMaxSec: 210`, `postBookingMinSec: 120`, `postBookingMaxSec: 270`, `maxTurns: 6`.
     - Start with `autoSend: false` (draft/review mode) unless the user explicitly asks to enable live `autoSend: true`.
   - Monitor live conversations via `list_sms_reply_threads` and `list_phone_inbox`.
4. **Configure and run LiveKit GPT-Live 1.1 AI Voice calls safely**:
   - Once an active line `connectionId` exists, inspect `get_ai_voice_settings` and configure greeting, script, voice, and guardrails with `configure_ai_voice_agent`.
   - **Mandatory TCPA / consent gate before any call**: Always call `check_ai_voice_eligibility` for the target number first. If consent is not yet recorded and the user has verifiable express written consent, log it with `record_ai_voice_consent` before calling `start_ai_voice_call`.
   - Review call logs, recordings, and transcripts with `list_ai_voice_calls` and `get_ai_voice_call`.
5. **Enforce phone DNC & opt-outs strictly**:
   - Inspect suppression state with `manage_phone_dnc(action: "list")` and suppress any STOP/opt-out request immediately with `manage_phone_dnc(action: "suppress")`.
   - Always confirm explicitly with the user before triggering `send_sms`, `send_mms`, `place_phone_call`, or `start_ai_voice_call`.
