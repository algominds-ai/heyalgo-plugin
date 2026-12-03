---
name: build-campaign
description: >-
  Build a multi-channel email and LinkedIn outreach sequence in HeyAlgo from an
  existing buyer list, verify personalization variables, and open the
  interactive Outreach Flow Blueprint and 30-day Pipeline Simulator. Use when
  the user wants to create, edit, review, or launch an outbound campaign.
---

# Build a Multi-Channel Outreach Campaign in HeyAlgo

Follow this workflow when building or reviewing an outbound sequence:

1. **Inspect the audience list**:
   - Call `list_lists` if no list ID was provided, then call `get_list_rows` to inspect the available columns and `templateVariables`.
2. **Draft the sequence**:
   - Call `create_sequence` attached to the chosen buyer list.
   - Add concise multi-channel steps using `add_sequence_step` (for example: Day 1 Email, 2-to-3-day Wait, Day 3 LinkedIn Invite/Message).
   - Reference display-name template variables such as `{{First name}}`, `{{Company}}`, `{{Title}}`, `{{Buying Signal}}`, and `{{Personalized Opener}}`.
3. **Enforce cold-outreach deliverability**:
   - Keep initial cold emails plain text only, with **zero links, zero URLs or bare domains, and zero unsubscribe footers or postal addresses**.
   - Ensure per-lead personalization so no two prospects receive identical copy.
4. **Open the interactive Blueprint & Simulator**:
   - Call `get_sequence` so the user can inspect the **Outreach Flow Blueprint**, toggle **Live Buyer Preview** across real leads, and adjust the **30-Day Pipeline Simulator**.
5. **Check launch entitlement before activating**:
   - Before calling `set_sequence_status(action: "publish")`, verify `get_billing_status` and obtain clear user confirmation before going live.
