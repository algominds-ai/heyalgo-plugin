---
name: first-buyer-pack
description: >-
  Run HeyAlgo's full self-serve PLG discovery-to-launch flow inside Claude,
  Antigravity, Cursor, or ChatGPT: run a 3-question ICP discovery, hunt live
  in-market buyers with <45-day dated signals, score them on a strict 5-factor
  PLI rubric (>=90/100) with transparent rejected candidates, build a full
  10-element Deal Dossier + named 3-person Buying Chain + sendable Cracked Lead
  Magnet ("Pretzel") + zero-link multi-channel copy, populate a live HeyAlgo
  list and draft sequence (opening the Buyer Signal Radar), calibrate live on a
  1-to-10 loop, and convert with spoken-ACV ROI math and 1-click checkout. Use
  on new/empty workspaces, when the user asks to "find my perfect buyer",
  "build a buyer pack", "show me what HeyAlgo can find", "run discovery",
  "create a lead magnet", or continues from a heyalgo.ai/pack link.
---

# Build Your First 10/10 Buyer Pack & Live Campaign in HeyAlgo

Follow this exact 10-beat self-serve workflow whenever a user connects HeyAlgo for the first time, asks to see their perfect buyer, wants a complete signal-backed deal dossier + lead magnet + copy, or pastes a `heyalgo.ai/pack` handoff prompt.

---

## Beat 1 — Silent Context Sync & Max 3 Discovery Questions (30s)

1. **Pull workspace & channel state (live 1.0.0 safe):**
   - Call `list_workspaces`, `get_knowledge_base`, `get_member_profile`, `list_accounts`, `get_telephony_status`, and `get_billing_status` first (or call `get_workspace_snapshot` in 1 round-trip when present in `tools/list`).
   - Check `canSend` and `readOnly` on every Gmail account returned by `list_accounts`: if Gmail is connected read-only (`readOnly: true` / `canSend: false`), surface `reconnectUrl` (or call `get_connect_account_link(provider: "gmail")`) so the user upgrades `gmail.send` before launching email outreach, and link `https://heyalgo.ai/university/certifications#fix-google-calendar-oauth` if Google OAuth prompts stall.
   - Reuse everything already known from this conversation, memory, or local workspace files. If the user shared a company URL or domain and the knowledge base is thin, run one fast `web_search` on their domain first so you never ask obvious questions.
2. **Ask only the missing questions from this 3-question max set** (skip any question already answered in context or KB):
   - **Dream buyer + hard pass:** *"Who is the exact type of company you wish you had 5 more of — and what one detail makes someone an instant pass (too small, already has an internal team or PEO, wrong tech stack, wrong geography)?"*
   - **Offer lens:** *"Are we hunting for your core offer, a specific sub-offer/service line/book funnel, or (if recruiting) filling an active job description?"*
   - **Low-end deal value:** *"Roughly what is one won client worth per year on the low end?"*
3. **Persist immediately:** Save confirmed ICP, offer, exclusions, and deal value via `update_knowledge_base` (and voice/signature details via `update_member_profile`) so the user never repeats themselves.

### Special Operating Modes (Detect Automatically)
- **Two-Sided Recruiter Mode (JD -> Pillar Candidates):** If the user pastes or describes an open role they are filling for a client, flip the hunt to find 3–5 verified passive pillar candidates with recent public career/project signals, score them on a 5-factor Candidate Fit rubric (`>=90/100`), save them to a HeyAlgo list, and generate an anonymized **Sample Candidate Page** (the exact sendable asset that wins hiring-manager replies).
- **Sub-Offer / Multi-Thesis Pivot Mode:** If the user asks to test a secondary offer, book/event funnel, or separate thesis, scope this hunt strictly to that lens without overwriting their core ICP unless they confirm.

---

## Beat 2 — Transparent Live Hunt + Strict 5-Factor PLI (`>=90/100`) & Rejections

1. **Search fresh public triggers (`<45 days`):**
   - Run 2–3 parallel `web_search` calls with `startPublishedDate` formatted as `YYYY-MM-DD` (within the last 45 days; never rely on stale 6-month triggers when fresher signals exist).
   - Only where deeper company financials, corporate registries, tech stack, or funding records strengthen proof on a shortlisted finalist beyond `web_search`, call `discover_monid_tools` with short keywords (e.g. `"website technologies"`, `"company funding"`, `"corporate registry"`) and execute targeted `free`/`low` `costTier` tools via `run_catalog_tool` (avoid bulk `medium`/`high` catalog loops).
   - Check `list_dnc` if targeting a sensitive territory so restricted domains/contacts are excluded upfront.
2. **Score 3–5 real candidates using the Honest 5-Part PLI Rubric:**
   - Every factor is scored `0` to `20`, and `pliScore` MUST equal the exact arithmetic sum of all five scores (`Urgency + Money + Authority + Fit + Reachability === pliScore`). Never pad or fabricate evidence.
   - **Urgency (`/20`):** Concrete dated event within the last 45 days with a clickable primary source URL.
   - **Money (`/20`):** Verifiable funding round, revenue band, expansion spend, or active budget proof.
   - **Authority (`/20`):** Named decision-makers with verified current titles and clickable LinkedIn URLs.
   - **Fit (`/20`):** Exact match on vertical, headcount/size band, geography, and user's hard-pass exclusions.
   - **Reachability (`/20`):** Enrichable work email via `enrich_email` (workspace providers such as BetterContact, or Monid/TREG catalog — never reference or rely on direct Findymail) plus active LinkedIn or reachable direct phone.
   - **Spotlight floor:** Target `>= 90/100` for the #1 Spotlight buyer. If the highest genuine candidate scores below 90, state the honest score transparently and explain the one missing check.
3. **Show 1–2 Rejected Candidates transparently:**
   - Explicitly list 1–2 real companies you evaluated and threw out, with their honest lower PLI score and exact exclusion reason (for example: *"Rejected Acme Dental (64/100) — only 2 locations, below your $25M floor"* or *"Rejected Northstar Logistics (71/100) — already runs an embedded PEO"*). Showing what you rejected builds immediate trust in the filter.

---

## Beat 3 — Deliver the Full 10-Element Deal Dossier + Built Lead Magnet + Live Workspace

Present all 10 elements cleanly with zero filler and zero repetition:

1. **The Perfect Buyer (Spotlight):** Company name, HQ, size band, website, **PLI Score (`XX/100`)**, and the 5-factor breakdown with clickable primary proof links.
2. **Why It's a Fit:** Written in the user's exact buyer-market language (never generic; never assume recruitment unless the user actually recruits).
3. **Why Now (Dated Buying Timeline):** 2–4 chronological dated triggers with clickable primary source URLs.
4. **The Way In (External Gap Diagnosis):** One concrete public operational gap you diagnosed from live evidence (for example: missing state salary ranges creating compliance exposure, active platform migration hiring without a lead, or crossing a 50-employee compliance cliff with no dedicated ops function).
5. **The People & Why Them (3-Person Buying Chain):**
   - `FEELS THE PAIN` — Functional VP or operator living the daily friction
   - `RUNS THE PROCESS` — Director or technical/ops evaluator who scopes the work
   - `SIGNS` — CEO, CFO, Founder, or Managing Partner who approves budget
   - For each person: Name, Title, clickable LinkedIn URL, 1-line personal "why them right now", and BetterContact-enriched work email (note `emailsMasked: true` transparently on free workspaces).
6. **The Proof (Signal-Finding Transparency):** Clickable primary source badges + a 1-sentence plain-English explanation of how HeyAlgo spotted and cross-checked the trigger.
7. **The Cracked Lead Magnet ("The Pretzel") — BUILT AS A SENDABLE 1-PAGE EXAMPLE:**
   - Pick the right vertical-specific micro-deliverable (`<= 5 days` turnaround, `<= 8 hours` effort, zero internal system access required):
     - **Recruiting / Executive Search:** 2 anonymized pre-vetted passive candidates matching their live open role (exact comp range, years experience, relevant project proof, availability)
     - **Dev / AI / Product Agency:** 1-screen clickable micro-prototype or working integration sketch for a live public workflow
     - **Cybersecurity / Compliance:** 2–3 live unauthenticated public exposure or posture findings ranked by urgency
     - **HR / Fractional / Advisory / Consulting:** 1-page gap teardown naming 2–3 concrete public compliance, hiring, or process gaps
     - **SaaS / B2B Tech:** Custom benchmark tear-down comparing their public funnel, stack, or listings against 2 named peers
   - **Banned generic words (NEVER use):** *"free audit"*, *"roadmap"*, *"checklist"*, *"15-minute consultation"*, *"discovery call"*, *"strategy session"*, *"synergy"*, *"streamline"*, *"unlock value"*.
   - **Name 2–3 real observed items** of the Spotlight buyer and render a clean **1-page sendable Pretzel preview** branded `[User Company] x [Spotlight Buyer]` (zero HeyAlgo or Algominds internal mentions inside the buyer-facing asset!) so the user sees literally what they will send when the buyer says yes.
8. **The Copy & Messaging We'd Send (Multi-Channel, Zero Cold Links, Native Device Previews):**
   - Label clearly upfront: **`Sent from YOUR connected accounts | 1-Click Approval Gate (nothing sends without your OK)`** so self-serve users never confuse this with third-party SDR avatars or fear unapproved sends.
   - **Cold Email 1–3 (Gmail / Outlook Inbox Preview):** Plain text only (`sendAsHtml: false`, `allowLinks: false`, `includeUnsubscribeFooter: false`), ZERO URLs, ZERO bare domains, ZERO unsubscribe footers, short scannable lines, ending on a tiny permission ask to send the Cracked Lead Magnet.
   - **LinkedIn Invite + InMail / Message 1–3 (LinkedIn Chat Preview):** Blank connection invite (`config: {}`), natural Msg 1 (`"Hey <first>, thanks for connecting."` + dated trigger + Pretzel ask).
   - **SMS Opener + Human-Fast Reply Agent Preview (iPhone Messages Preview):** Ultra-short conversational mobile opener (zero cold links) + a 3-turn illustrative Reply Agent booking exchange showing how a `"Sure, send it over"` reply turns into a confirmed calendar invite at a natural 90–210s human cadence.
   - **Visual rule across ALL hosts (MCP Apps, Antigravity, & Claude Code CLI):**
     - **MCP Apps hosts (Antigravity, Claude Desktop, ChatGPT):** Call `save_buyer_pack` (when available) or `get_list_rows` / `get_sequence` so HeyAlgo's native `ui://heyalgo/leads.html` **10/10 Dossier** and `ui://heyalgo/campaigns.html` **Flow Blueprint** render interactive **Gmail / Outlook inbox**, **LinkedIn Messaging chat**, and **Titanium iPhone SMS** frames automatically.
     - **Terminal hosts (Claude Code CLI):** Terminal sessions cannot render `ui://` iframes inline. Pipe the Buyer Pack JSON straight into the bundled zero-dependency previewer (`python3 <skill_dir>/scripts/render_buyer_pack_preview.py --open`) so the full interactive 10/10 Dossier (PLI dial, 5-factor breakdown, Buying Chain, Pretzel, Gmail/Outlook, LinkedIn Chat, and Titanium iPhone SMS) pops open cleanly in the browser alongside your concise terminal summary.
     - **Antigravity inline Generative UI:** Pass `--inline --out <artifact_dir>/buyer_pack_preview.html` and embed `<agent-embed src="file:///<artifact_dir>/buyer_pack_preview.html"></agent-embed>`.
9. **Example of the Accounts & Live Workspace Population (Eliminates Empty-State Shock):**
   - Build the live list and review-mode draft sequence immediately so the user's dashboard already looks alive (if `save_buyer_pack` or `create_campaign_from_buyers` is present in `tools/list`, you can execute list + sequence creation in a single atomic call; otherwise use the standard live `1.0.0` steps below):
     1. Call `create_list` (`kind: "people"`, columns: `["PLI Score", "Buying Signal", "The Way In", "Cracked Lead Magnet", "Personalized Opener", "Phone", "Source URL"]`).
     2. Call `add_leads_to_list` with all verified contacts (passing custom values via `cells`; if the client schema predates `cells`, call `set_list_cell` with the returned column IDs and row IDs).
     3. Enrich missing work emails via `enrich_email({ recordId })`. If `unlock_golden_lead` is present in `tools/list` on a free workspace, offer it to reveal up to **3 free verified unmasked emails**.
     4. Call `get_list_rows` immediately so **HeyAlgo's Obsidian Spotlight Cards (for 1-5 leads) or Buyer Signal Radar (for 6+ leads)** renders inline!
   - Build the matching draft sequence in `review` mode:
     1. Call `create_sequence` attached to the new list.
     2. Call `add_sequence_step` using ONLY display-name variables from `get_list_rows.templateVariables` (`{{First name}}`, `{{Company}}`, `{{Buying Signal}}`, `{{Personalized Opener}}`), blank `linkedin_invite` (`config: {}`), and a `condition` (`check: "has_phone"`) branch for SMS if a compliant Telnyx line is active.
     3. Call `update_sequence_settings` to wire connected senders (verifying `canSend: true`) and `reviewMode: "every_message"`.
     4. Call `get_sequence` to verify zero `issues`, `warnings`, and `dataHealth` gaps, and render the **Outreach Flow Blueprint** inline.
   - **Optional Zero-Risk Live Sandbox Tools (When Present in `tools/list`):**
     - `simulate_buyer_reply` (`sms`, `email`, or `linkedin`) to preview a multi-turn Reply Agent booking thread with zero external sends.
     - `send_self_test` to send a plain-text cold email strictly to the user's own inbox to verify formatting and deliverability firsthand.
     - `create_signal_watch` to monitor their ICP every weekday/week for fresh `<45d` buying signals in review mode.
   - If running inside a host that supports inline interactive HTML artifacts (such as Antigravity Generative UI or Claude Artifacts), optionally render a crisp interactive **10/10 Buyer Pack & Pretzel Card** alongside the live HeyAlgo Buyer Signal Radar.
10. **What Else We Surfaced Today:** List the 2–5 saved Runners-Up with their PLI score, dated trigger, and why each cleared the bar.

---

## Beat 4 — Live 1-to-10 Calibration Loop -> Spoken-ACV ROI -> 1-Click Checkout & Launch

1. **Ask the exact calibration question:**
   > *"Honestly out of 10, how close is **[Spotlight Company]**? Give me one tweak (bigger, smaller, exclude X, different geo or trigger) and I'll re-hunt live in 20 seconds — or say **launch** to pull 25 more buyers like this and turn it on."*
2. **If they give ANY tweak or score below 9/10:**
   - Immediately save their refinement/exclusion via `update_knowledge_base`.
   - Re-run Beat 2 + Beat 3 live in one pass, replacing the Spotlight and updating the HeyAlgo list cleanly until it hits 9–10/10.
3. **When they say "get it", "launch", or "unlock":**
   - **Spoken-ACV ROI Math:** Anchor to their own low-end deal value (e.g., *"At your \$85,000 deal value, 1 closed deal pays for 425 months of HeyAlgo (\$200/mo — the same seat cost as Claude Max or ChatGPT Pro)."*).
   - **Check Billing & Launch Smoothly:**
     - Call `get_billing_status` to inspect active plans, any `closerPlan` (such as `$750/mo` 300K credits), and any active `trialPromos` returned by the server.
     - If `canLaunch` is `false`, call `create_subscription_checkout_link`, present the checkout URL clearly (noting any active trial promo returned by `get_billing_status`), and poll `get_billing_status` every 5 seconds until `canLaunch` is `true`.
     - Once active, re-read `get_list_rows` to reveal unmasked emails, offer to expand the list to 20–25 matching buyers, verify connected sender accounts (`list_accounts` checking `canSend: true` / `get_telephony_status`), and ask explicit confirmation before calling `set_sequence_status(action: "publish")`.
   - **Zero-Time Escalation (Only If Asked):** If the user explicitly says they lack bandwidth to review drafts or run outreach themselves, briefly mention Algominds' optional Done-For-You path without interrupting self-serve setup.
