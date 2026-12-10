---
name: find-buyers
description: >-
  Research in-market B2B buyers showing dated buying signals with live web
  search and managed research tools, save them into a HeyAlgo lead list with
  email, LinkedIn, phone, and personalized openers, and open the interactive
  Buyer Signal Radar. Use when the user asks to find leads, prospects,
  accounts, or buyers for outbound outreach.
---

# Find In-Market Buyers in HeyAlgo

Follow this workflow when sourcing qualified omnichannel buyers through the HeyAlgo MCP server:

1. **Align with workspace context**:
   - Call `list_workspaces` and `get_knowledge_base` first so your ICP, offer, booking link, and exclusions match the active workspace without asking redundant onboarding questions.
   - If the workspace has zero lists yet or the user wants a full 10/10 Spotlight Dossier + 5-factor PLI rubric + Cracked Lead Magnet + multi-channel copy + 1-to-10 live recalibration, switch to the `/first-buyer-pack` skill workflow.
   - Check `list_dnc` if targeting a sensitive territory or client account list.
2. **Discover real dated buying signals (<45 days)**:
   - Use `web_search` (pass `startPublishedDate` as `YYYY-MM-DD` within the last 45 days and `userLocation` when helpful) to find real companies and decision-makers showing recent, verifiable buying signals (funding rounds, executive hires, open sales/engineering roles, launches, or expansion news).
   - Only on shortlisted accounts where deeper company funding, tech stack, or corporate registry data strengthens proof beyond `web_search`, call `discover_monid_tools` with short keywords (for example `"website technologies"`, `"company funding"`, or `"corporate registry"`) and run targeted `free`/`low` `costTier` lookups via `run_catalog_tool` (never run paid catalog tools in bulk across unshortlisted leads).
   - Score top accounts honestly on the 5-factor PLI rubric (Urgency, Money, Authority, Fit, Reachability — each `/20`, exact sum `=== PLI`) and note 1–2 rejected candidates transparently when calibrating a new ICP.
3. **Create a structured omnichannel list**:
   - Call `create_list` with a clear cohort name (`kind: "people"`) and custom columns up front: `["PLI Score", "Phone", "Buying Signal", "The Way In", "Personalized Opener", "Source URL"]` (plus any vertical-specific column like `"Role"` or `"Cracked Lead Magnet"`).
   - Note that HeyAlgo automatically recognizes phone column names (`Phone`, `Phone Number`, `Mobile`, `Mobile Number`, `Cell`, `Cell Phone`, `Direct Phone`, `Work Phone`) for `has_phone` branching and SMS dispatch.
4. **Save and enrich prospects**:
   - Save verified leads with `add_leads_to_list` (include `firstName`/`lastName` or `fullName`, `title`, `companyName`, `companyDomain`, `email`, `linkedinUrl`, and custom `cells` keyed by column name when supported; if your client schema predates `cells`, populate custom columns via `set_list_cell` using the `c_*` column IDs returned by `create_list` and `rowIds` returned by `add_leads_to_list`).
   - Enrich missing work emails via `enrich_email` (pass `recordId` when saved to a list, or `name` + `domain` / `linkedinUrl`) using active workspace enrichment providers such as BetterContact (`get_enrichment_settings`) or Monid/TREG catalog tools (never direct Findymail).
5. **Verify channels, calibrate 1-to-10, and render the Buyer Signal Radar**:
   - Finish by calling `get_list_rows` on the list so you verify `columns`, `templateVariables`, `record.email`, `record.phone`, and `onDnc`, and render the interactive **Buyer Signal Radar** inline (note: on free plans `emailsMasked: true` masks raw contact values until a paid plan is active).
   - When calibrating a new ICP or starting a campaign, present your strongest single buyer first and ask: *"What is this buyer out of 10, and what would make it a 10/10?"* Persist tweaks with `update_knowledge_base` and only scale to 20–25 buyers once the user rates the lead 9–10/10.
