---
name: signal-plays
description: >-
  Run one of 12 signal-based B2B outbound, inbound-led, value-first, or
  recruiting plays in HeyAlgo, using live web search and dated job posts.
  Checks Do-Not-Contact first, proves one buyer before scaling, waits for an
  explicit cap before saving or enriching, and keeps outreach in review mode.
  Use when the user asks for GTM playbooks, trigger ideas, recruiting signals,
  competitor-complaint campaigns, champion job changes, or LinkedIn
  post-engager outreach.
---

# Signal Plays in HeyAlgo

Use this skill when the user wants to run a specific trigger-based GTM play inside one HeyAlgo workspace, from research to a saved list and a reviewed draft.

## Tools These Plays Use

- **On every endpoint**: `web_search`, `search_job_posts`, `list_workspaces`, `get_knowledge_base`, `list_dnc`, `create_list`, `add_leads_to_list`, and `get_list_rows`.
- **`search_job_posts`** returns open posts with their real posted date from Ashby, Greenhouse, and Lever boards. Use it first for any hiring signal; use `web_search` for other job boards.
- **`web_search`** is also how to check role changes and public LinkedIn posts. Write natural-language queries; it responds to them better than to rigid search operators.
- **Not on every endpoint**:
  - If `enrich_email` is not exposed (as on `/api/mcp/openai`), save the buyer without an email and let the user look it up in the HeyAlgo app.
  - If `discover_monid_tools` / `run_catalog_tool` are not exposed, rely on `web_search` and public company/ATS pages rather than guessing missing fields.

## Always Run First (Preflight)

1. Confirm workspace context with `list_workspaces`, `get_knowledge_base`, and `list_dnc`.
2. Check available credits with `get_credits`.
3. Never save rows, enrich emails, or create sequences until the user explicitly requests that step with a stated target cap (for example, up to 10 or 20 buyers).

## Core Play Catalog

Pick the play that matches the user's ICP and offer, then execute with verified dated evidence (`<45 days` preferred for event triggers, or explicit verification date `YYYY-MM-DD` for live state signals like open role counts; primary source URL required):

### Signal-Based Plays (Target Direct Buyers, Exclude Staffing Agencies)
1. **Fresh Funding Round**: Seed to Series B companies funded within the last 45 to 60 days. Anchor copy on what the raise forces them to build next, not generic congratulations.
2. **Hire Us Instead**: Open job posts from the last 14 to 45 days (`search_job_posts` with `postedWithinDays`) for roles the user's product or service replaces or accelerates (SDR, BDR, RevOps, fractional finance, agency roles). Reach the hiring manager with a faster ramp angle.
3. **New Executive First 90 Days**: Newly appointed VP of Sales, CRO, CMO, or Head of Growth who joined a new company (exclude internal promotions unless specified). Reach them while auditing stack and pipeline.
4. **Champion Job Changes**: Past customers or warm champions who moved to a new ICP-fit company within the last 6 months. Open on the prior relationship and map co-decision-makers.
5. **Competitor Complaints**: Pull recurring public review complaints for 2 to 3 named competitors via `web_search`, group into 2 or 3 concrete friction themes, identify accounts confirmed to use those competitors (job descriptions or public tech footprints), and write from the exact theme.
6. **Tech or DNS Shift**: Companies adopting or migrating complementary stack tools (CRM, ATS, cloud, payments). Pair the observed stack change with the workflow gap it opens.

### Inbound-Led & Value-First Plays
7. **LinkedIn Post Engagers**: Ask the user to paste the people who liked or commented on their LinkedIn post (these tools do not read likes or comments), filter strictly to ICP decision makers not in `list_dnc`, and draft personalized 2-idea openers referencing the post topic.
8. **Upfront Value / Campaign Ideas**: Summarize an ICP account's public positioning via `web_search`, produce 2 specific, non-generic campaign or audit ideas tailored to their offer, verify a small sample with the user, and lead with the ideas instead of a meeting pitch.

### Recruiting & Staffing Plays (For Recruiting/Staffing Firms Targeting Hiring Employers)
*(Note: When a recruiting or staffing firm runs Plays 9 to 12, target direct hiring employers and exclude competing recruiting/staffing agencies.)*

9. **Before the Job Post**: Identify employers where a sales, engineering, or practice leader recently departed (confirmed with `web_search` through a public move announcement or press). Locate their former boss or CEO and open before the replacement req hits job boards.
10. **Spot the Missing Recruiter**: Find scaling employers posting 4+ concurrent open roles with no publicly listed in-house talent acquisition staff:
    - **How to verify 4+ open roles**: Call `search_job_posts` with the company's board in `boardUrls` (Ashby, Greenhouse, or Lever) and count the open posts it returns. For any other board, find the public careers page with `web_search` and count from the source URL. Record the newest posting date (or verification date `YYYY-MM-DD` labeled `Verified YYYY-MM-DD`) in `Signal Date`.
    - **How to check for in-house recruiters**: Search public leadership/team pages and LinkedIn via `web_search` (`"<Company Name>" recruiter OR "talent acquisition" OR "head of people"`). Because search absence is not proof of zero headcount, state the check honestly (e.g., *"No public in-house recruiter or TA lead listed as of YYYY-MM-DD"*), and never overclaim certainty in outreach copy.
    - Target the founder, COO, or functional VP currently absorbing screening work.
11. **Detect a New ATS Switch**: Spot employers migrating job postings onto a new Applicant Tracking System (Greenhouse, Ashby, Lever, Workable) while older board URLs still exist in search results. Reach the Head of People or Talent lead during rollout.
12. **Read Quiet Growth**: Identify employers expanding department headcount (new hires announcing start dates on LinkedIn or new office/product announcements) with zero active public job board listings, indicating referral or stealth hiring bottlenecks. Reach the CEO, COO, or VP leading that function.

## Execution Protocol

1. **Prove 1 concrete buyer in chat first**:
   - Use `web_search` and `search_job_posts` before any catalog lookup.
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
   - Enrich missing work emails (`enrich_email`, when exposed) only on a separate explicit request.
3. **Hand off cleanly to the `build-campaign` skill**:
   - When the user asks to draft outreach, follow the `build-campaign` skill (invoked as `/build-campaign` in hosts with slash commands) for the strategy brief, copy check, opt-out setup, schedule, and `reviewMode: "every_message"` preview via `get_sequence`.
   - Never publish or send without explicit user confirmation on exact targets.
