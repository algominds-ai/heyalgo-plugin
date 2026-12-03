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
   - Check `list_dnc` if targeting a sensitive territory or client account list.
2. **Discover real dated buying signals**:
   - Use `web_search` (pass `startPublishedDate` and `userLocation` when helpful) to find real companies and decision-makers showing recent, verifiable buying signals (funding rounds, executive hires, open sales/engineering roles, launches, or expansion news).
   - For deeper company funding, tech stack, registry, or phone validation data, call `discover_monid_tools` with short keywords (for example `"company funding"` or `"tech stack"`) and execute ready tools via `run_catalog_tool`.
3. **Create a structured omnichannel list**:
   - Call `create_list` with a clear cohort name (`kind: "people"`) and custom columns up front: `["Phone", "Buying Signal", "Personalized Opener"]` (plus any vertical-specific column like `"Role"` or `"Source URL"`).
   - Note that HeyAlgo automatically recognizes phone column names (`Phone`, `Phone Number`, `Mobile`, `Mobile Number`, `Cell`, `Cell Phone`, `Direct Phone`, `Work Phone`) for `has_phone` branching and SMS dispatch.
4. **Save and enrich prospects**:
   - Save verified leads with `add_leads_to_list` (include `firstName`/`lastName` or `fullName`, `title`, `companyName`, `companyDomain`, `email`, `linkedinUrl`, and custom `cells` keyed by column name when supported; if your client schema predates `cells`, populate custom columns via `set_list_cell` using the `c_*` column IDs returned by `create_list` and `rowIds` returned by `add_leads_to_list`).
   - Enrich missing work emails via `enrich_email` (pass `recordId` when saved to a list, or `name` + `domain` / `linkedinUrl`) where workspace enrichment providers are available (`get_enrichment_settings`).
5. **Verify channels and render the Buyer Signal Radar**:
   - Finish by calling `get_list_rows` on the list so you verify `columns`, `templateVariables`, `record.email`, `record.phone`, and `onDnc`, and render the interactive **Buyer Signal Radar** inline (note: on free plans `emailsMasked: true` masks raw contact values until a paid plan is active).
