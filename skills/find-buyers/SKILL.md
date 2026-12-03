---
name: find-buyers
description: >-
  Research in-market B2B buyers showing dated buying signals, save them into a
  HeyAlgo lead list with verified contact channels and custom openers, and open
  the interactive Buyer Signal Radar. Use when the user asks to find leads,
  prospects, accounts, or buyers for outbound outreach.
---

# Find In-Market Buyers in HeyAlgo

Follow this workflow when sourcing qualified buyers through the HeyAlgo MCP server:

1. **Align with workspace context**: Call `list_workspaces` and `get_knowledge_base` first so your ICP, positioning, and offer match the active workspace without asking redundant onboarding questions.
2. **Discover real buying signals**: Search for real, verifiable buyers and companies showing dated intent signals (recent funding, executive hires, open sales/engineering roles, product launches, or tech stack changes).
3. **Create a structured list**:
   - Call `create_list` with a clear descriptive name for the ICP cohort.
   - Add custom columns `Buying Signal` and `Personalized Opener` using `add_list_columns`.
4. **Save and enrich prospects**:
   - Save verified leads with `add_leads_to_list` (including name, title, company, domain, email, LinkedIn URL, dated `Buying Signal`, and concise `Personalized Opener`).
   - Enrich missing work emails via `enrich_email` where needed.
5. **Render the interactive Buyer Signal Radar**:
   - Finish by calling `get_list_rows` on the new list so the interactive HeyAlgo **Buyer Signal Radar** renders inline (with company cluster arcs, signal tiers, live enrichment, and retina PNG export).
