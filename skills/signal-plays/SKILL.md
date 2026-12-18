---
name: signal-plays
description: >-
  Run 12 proven signal-based B2B outbound, inbound-led, value-first, and
  recruiting plays natively inside HeyAlgo without stitching separate data or
  sending tools (works on full /api/mcp, ?profile=core, and /api/mcp/openai
  with web_search fallbacks). Enforces DNC checks, 1-buyer 10/10 calibration,
  explicit caps before saving or enriching, and human review mode before any
  outreach. Use when the user asks for GTM playbooks, trigger ideas, recruiting
  signals, competitor-complaint campaigns, champion job changes, or LinkedIn
  post-engager outreach.
---

# Signal Plays in HeyAlgo

Use this skill when the user wants to run a specific trigger-based GTM play end-to-end inside one HeyAlgo workspace (`web_search`, `enrich_email`, lists, and omnichannel sequences).

## Endpoint Profile & Fallbacks

- **Recommended profiles**: Full `/api/mcp` or `?profile=core` (also works on `/api/mcp/openai` using `web_search`, `list_workspaces`, `get_knowledge_base`, `list_dnc`, `create_list`, `add_leads_to_list`, and `enrich_email`).
- **Fallbacks when optional tools are absent**:
  - If `get_workspace_snapshot` is not exposed, call `list_workspaces`, `get_knowledge_base`, and `list_dnc` directly.
  - If `research_linkedin_live` is not exposed, verify LinkedIn profiles, role changes, and public posts with descriptive natural-language `web_search` queries (since Exa-backed `web_search` responds better to natural-language queries than rigid search operators).
  - If `discover_monid_tools` / `run_catalog_tool` are not exposed, rely on `web_search` and public company/ATS pages rather than guessing missing fields.

## Always Run First (Preflight)

1. Confirm workspace context with `get_workspace_snapshot` (or `list_workspaces` + `get_knowledge_base` + `list_dnc`).
2. Check available credits with `get_billing_status` or `get_credits`.
3. Never save rows, enrich emails, or create sequences until the user explicitly requests that step with a stated target cap (for example, up to 10 or 20 buyers).

## Core Play Catalog

Pick the play that matches the user's ICP and offer, then execute with verified dated evidence (`<45 days` preferred for event triggers, or explicit verification date `YYYY-MM-DD` for live state signals like open role counts; primary source URL required):

### Signal-Based Plays (Target Direct Buyers, Exclude Staffing Agencies)
1. **Fresh Funding Round**: Seed to Series B companies funded within the last 45 to 60 days. Anchor copy on what the raise forces them to build next, not generic congratulations.
2. **Hire Us Instead**: Live job posts from the last 14 to 45 days for roles the user's product or service replaces or accelerates (SDR, BDR, RevOps, fractional finance, agency roles). Reach the hiring manager with a faster ramp angle.
3. **New Executive First 90 Days**: Newly appointed VP of Sales, CRO, CMO, or Head of Growth who joined a new company (exclude internal promotions unless specified). Reach them while auditing stack and pipeline.
4. **Champion Job Changes**: Past customers or warm champions who moved to a new ICP-fit company within the last 6 months. Open on the prior relationship and map co-decision-makers.
5. **Competitor Complaints**: Pull recurring public review complaints for 2 to 3 named competitors via `web_search`, group into 2 or 3 concrete friction themes, identify accounts confirmed to use those competitors (job descriptions or public tech footprints), and write from the exact theme.
6. **Tech or DNS Shift**: Companies adopting or migrating complementary stack tools (CRM, ATS, cloud, payments). Pair the observed stack change with the workflow gap it opens.

### Inbound-Led & Value-First Plays
7. **LinkedIn Post Engagers**: Inspect people who liked or commented on the user's (or a relevant industry) LinkedIn post via `research_linkedin_live` (or ask the user to paste/export the engager list if `research_linkedin_live` is unavailable), filter strictly to ICP decision makers not in `list_dnc`, and draft personalized 2-idea openers referencing the post topic.
8. **Upfront Value / Campaign Ideas**: Summarize an ICP account's public positioning via `web_search`, produce 2 specific, non-generic campaign or audit ideas tailored to their offer, verify a small sample with the user, and lead with the ideas instead of a meeting pitch.

### Recruiting & Staffing Plays (For Recruiting/Staffing Firms Targeting Hiring Employers)
*(Note: When a recruiting or staffing firm runs Plays 9 to 12, target direct hiring employers and exclude competing recruiting/staffing agencies.)*

9. **Before the Job Post**: Identify employers where a sales, engineering, or practice leader recently departed (confirmed via LinkedIn move announcement or press via `web_search` or `research_linkedin_live`). Locate their former boss or CEO and open before the replacement req hits job boards.
10. **Spot the Missing Recruiter**: Find scaling employers posting 4+ concurrent open roles with no publicly listed in-house talent acquisition staff:
    - **How to verify 4+ open roles**: Run natural-language `web_search` queries (pass `startPublishedDate` within the last 45 days where supported) for the company's public careers page or hosted ATS board (Ashby, Greenhouse, Lever, Workable) and count active open roles directly from the source URL. Record the newest posting date (or verification date `YYYY-MM-DD` labeled `Verified YYYY-MM-DD`) in `Signal Date`.
    - **How to check for in-house recruiters**: Search public leadership/team pages and LinkedIn via `web_search` (`"<Company Name>" recruiter OR "talent acquisition" OR "head of people"`) and `research_linkedin_live` (when exposed). Because search absence is not proof of zero headcount, state the check honestly (e.g., *"No public in-house recruiter or TA lead listed as of YYYY-MM-DD"*), and never overclaim certainty in outreach copy.
    - Target the founder, COO, or functional VP currently absorbing screening work.
11. **Detect a New ATS Switch**: Spot employers migrating job postings onto a new Applicant Tracking System (Greenhouse, Ashby, Lever, Workable) while older board URLs still exist in search results. Reach the Head of People or Talent lead during rollout.
12. **Read Quiet Growth**: Identify employers expanding department headcount (new hires announcing start dates on LinkedIn or new office/product announcements) with zero active public job board listings, indicating referral or stealth hiring bottlenecks. Reach the CEO, COO, or VP leading that function.

## Execution Protocol

1. **Prove 1 concrete buyer in chat first**:
   - Use `web_search` (and `research_linkedin_live` when exposed) before any catalog lookup.
   - Present one verified buyer in chat with: company, decision maker + title, exact dated trigger (or verified date) + primary source URL, why they fit, and explicit disqualifier checks (not in `list_dnc`, not a competing staffing agency, trigger within window).
   - Ask: *"What is this buyer out of 10, and what would make it a 10/10?"*
2. **Wait for separate approval before scaling, saving, or enriching**:
   - Treat a 9 or 10 rating as fit confirmation only.
   - Only after the user explicitly asks to scale and states a cap (e.g., "save up to 15 buyers"), create the list (`create_list`, `kind: "people"`) using the standard HeyAlgo column set aligned with the `find-buyers` skill (`["PLI Score", "Phone", "Buying Signal", "The Way In", "Personalized Opener", "Source URL", "Signal Date", "ICP Door"]`):
     - `Buying Signal`: 1-sentence factual summary of the verified trigger
     - `Signal Date`: exact trigger date or `Verified YYYY-MM-DD` for live state signals
     - `Source URL`: clickable primary proof URL
     - `ICP Door`: short 2-to-4-word segment label naming which buyer angle applies (e.g., `Series A SaaS`, `Scaling Without TA`, `New CRO First 90d`)
     - `The Way In`: concise commercial angle tying the signal to the user's offer
     - `Personalized Opener`: lead-specific first line grounded in the verified trigger
   - Save approved rows in one batched `add_leads_to_list` call and render `get_list_rows`.
   - Enrich missing work emails (`enrich_email`) only on a separate explicit request.
3. **Hand off cleanly to the `build-campaign` skill**:
   - When the user asks to draft outreach, follow the `build-campaign` skill (invoked as `/build-campaign` in hosts with slash commands) to run the Strategy Brief, anti-AI-slop QC check, compliant opt-out setup, schedule wiring, and `reviewMode: "every_message"` preview via `get_sequence`.
   - Never publish or send without explicit user confirmation on exact targets.
