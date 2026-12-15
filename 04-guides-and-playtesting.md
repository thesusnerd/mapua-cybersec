# Player Guide, Facilitator / Demo Script & Playtesting Kit

This package fulfills the remaining **Option 03 (*Cyber Choices*)** deliverables from `proposal.md`:
1. **Player Instructions**
2. **Digital User & Facilitator Guide**
3. **5–7 Minute Live Presentation Script** (demonstrating meaningful branching live)
4. **Playtesting Consent Form, Observation Log & Revision Log Templates** (for >=2 sessions and >=8 testers)

---

## 1. Player Instructions

### How to Launch the Game
- **No installation required:** Double-click `prototype/index.html` to open it in any modern browser (Chrome, Safari, Edge, or Firefox), **or** run a local web server inside `prototype/` (`python3 -m http.server 8080` and visit `http://localhost:8080`).
- Works **100% offline**—safe for classroom projectors and lab computers.

### How to Play
1. On the Title Screen, enter an optional anonymous Tester ID (e.g., `T-01`) if participating in a playtest, then click **Start Monday Shift (Day 1)**.
2. Read the unfolding situation on the left panel and inspect **every tab** in the **Evidence Inspector** on the right panel (Email Headers, Chat Logs, Firewall/SIEM Logs, X.509 Certificates, SHA-256 Hashes, and EDR Process Trees).
3. Choose the action that best balances **Security Integrity**, **Enrollment Continuity**, and **Campus Trust**.
   - **Important:** Legitimate urgent requests (e.g., D02) are mixed with real attacks—blindly rejecting everything hurts Continuity and Trust!
4. Watch how your choices trigger persistent **Story State Flags** (`B1`–`B4`) that visibly alter later logs, evidence, and crises.
5. Complete all **14 decision points** (Days 1–5; ~20–30 minutes), then review your **Ending (A–D)** and **CompTIA Security+ C1–C5 Debrief** screen.

---

## 2. Digital User & Facilitator Guide

### Key Interface Controls
- **Live Playtime Timer (Top Right):** Automatically tracks active playtime (excluding the debrief) to verify the 20–30 minute target during playtesting.
- **How to Play Button:** Re-opens rules at any time without losing progress.
- **Story Map Button:** Opens the visual 5-day branching map showing visited nodes, current position, `B1`–`B4` branch points, and all 4 endings.
- **Presenter Mode Toggle:** Reveals the purple **Presenter Demo Bar** at the top, enabling facilitators/presenters to jump directly to any decision (`D01`–`D14`), switch `B1`–`B4` flags live, and immediately demonstrate how an alternate earlier choice transforms a later scene!
- **Export Playtest Log (`.md` / `.json`) on Debrief Screen:** Generates a clean, anonymous record of Tester ID, playtime, ending reached, final metrics, branch flags, and every choice made.

### Running a Facilitated Debrief (5–10 Minutes Post-Play)
After players finish Day 5, guide a brief discussion using the Debrief screen:
1. Ask players which **Ending (A–D)** they reached and which metric was hardest to keep high.
2. Highlight one legitimate request (`D02`) vs. one spoofed pretext (`D01` or `D06`)—discuss what specific header/evidence clues separated them.
3. Review the **CompTIA Security+ C1–C5 Mastery Bars** to pinpoint which chapter had the lowest score (often C4 PKI/Certificates or C5 EDR Containment).

---

## 3. 5–7 Minute Live Presentation Script (For Your Professor)

*Proposal Requirement: "Conduct a 5–7 minute sample playthrough, show how a different choice changes a later event, and explain the educational purpose of your design."*

| Time | Section | Presenter Actions & Talking Points |
|---|---|---|
| **0:00 – 0:45** | **Intro & Design Purpose** | Show the Title Screen. Explain the setting (**Mepwe Institute of Tekinolojia Online Enrollment Week**), the player's role (Junior SOC Analyst), the CIA trade-off metrics (*Security Integrity, Enrollment Continuity, Campus Trust*), and how all **14 decisions** map to **CompTIA Security+ Chapters 1–5**. |
| **0:45 – 2:00** | **Live Playthrough: D01 (Branch B1 — C1/C2)** | Click **Start Monday Shift**. Open the **Email + Headers** tab in the Evidence Inspector—point out `mepwe-edu-admin.example`, `Reply-To` mismatch, and `SPF: FAIL`. Choose **Option B (Verify out-of-band)**. Show the immediate metric delta, `B1_VERIFIED` flag chip, and Security+ concept note. Briefly click **D02** to highlight that legitimate requests are included so players cannot win by blindly blocking everything. |
| **2:00 – 3:30** | **Demonstrate Alternate Branch Live (D04 — C2)** | Click **Presenter Mode: ON**. Jump to **D04** with `B1 = B1_VERIFIED`—show the **green callback banner** & `IOC MATCH (DAY 1)` SIEM log showing failed attacker logins. **Now flip `B1` to `B1_COMPROMISED` and click Apply & Jump!** Point out how the exact same Day 2 scene now shows a **red breach banner** and `POST /admin/login 200 OK user=temp_audit_dean` in the SIEM log. *(Directly satisfies "show how a different choice changes a later event"!)* |
| **3:30 – 4:45** | **Showcase Crypto/PKI (D07 — C4) & Endpoint EDR (D11 -> D13 — C5)** | Jump to **D07** to show the **X.509 Certificate Inspector** (`CN=MIT-FreeWiFi-Proxy` self-signed MITM cert). Then jump to **D13** twice: first with `B4 = B4_ISOLATED_CLEAN` (manageable sync/DDoS crisis) vs. `B4 = B4_IGNORED_LIVE` (**3 BTC Ransomware Lockout**). |
| **4:45 – 6:00** | **Story Map, Debrief & Educational Value** | Open the **Story Map** modal to show the 5-day flow, 4 branches, and 4 endings. Click **Preview Debrief** to show the **CompTIA Security+ C1–C5 mastery breakdown**, decision audit trail, and **Export Playtest Log** button used for your >=8-tester playtesting sessions. |

---

## 4. Playtesting Protocol, Consent Form & Logs

### Playtesting Requirement Checklist (`proposal.md`)
- [ ] Conduct **at least 2 separate playtesting sessions** with different participants.
- [ ] Involve **at least 8 testers total** (e.g., 4–5 testers in Session 1 for v1, revise game, 4–5 new testers in Session 2 for v2).
- [ ] Record: confusing rules, unclear choices, timing problems (target: 20–30 min excl. debrief), and unintended shortcuts.
- [ ] Document **revisions made** between Session 1 and Session 2.

### Participant Information & Consent Statement (Read/Hand Out Before Playtesting)
> **Study / Playtest Title:** Evaluation of *Cyber Choices: Operation Enrollment Shield*  
> **Purpose:** I am testing a student-built educational cybersecurity simulation game to evaluate clarity of instructions, pacing, evidence readability, and alignment with CompTIA Security+ concepts.  
> **What You Will Do:** Play through the fictional 5-day simulation (~20–30 minutes), review the debrief screen, and share brief anonymous feedback (5 minutes).  
> **Ethics & Privacy:** All scenarios and data are fictional. No real passwords or personal data are collected. Your playtest log uses only an anonymous Tester ID (e.g., `T-01`). Participation is completely voluntary, and you may pause or withdraw at any time without penalty.  
> **Consent:** By proceeding with the playtest, I confirm I understand the purpose of this test and consent to my anonymized feedback and gameplay metrics being included in the course project report.

### Playtesting Observation Log Template

| Tester ID | Session # | Playtime (mm:ss) | Ending Reached | Final Metrics (SEC/CONT/TRUST) | Confusing Rules / Evidence Noted | Unintended Shortcuts Observed? | Post-Debrief Clarity (1–5) |
|---|---|---|---|---|---|---|---|
| `T-01` | Session 1 | | | | | | |
| `T-02` | Session 1 | | | | | | |
| `T-03` | Session 1 | | | | | | |
| `T-04` | Session 1 | | | | | | |
| `T-05` | Session 2 | | | | | | |
| `T-06` | Session 2 | | | | | | |
| `T-07` | Session 2 | | | | | | |
| `T-08` | Session 2 | | | | | | |

### Revision Log Template (Fill In After Session 1)

| Rev # | Issue Identified in Playtesting | Evidence / Tester IDs | Change Implemented in Prototype v2 | Verified in Session 2? |
|---|---|---|---|---|
| **R-01** | *(e.g., Testers missed the Reply-To header mismatch in D01)* | *(e.g., T-01, T-03)* | *(e.g., Added explicit "Official Domain" comparison row in Evidence Inspector)* | *(Yes/No)* |
| **R-02** | *(e.g., Playtime averaged 14 mins; needed richer log analysis)* | *(e.g., T-02, T-04)* | *(e.g., Expanded SIEM & EDR log tabs with realistic timestamps & IR notes)* | *(Yes/No)* |
| **R-03** | *(e.g., Testers tried clicking "reject/lockdown" on every decision)* | *(e.g., T-03)* | *(e.g., Strengthened Continuity/Trust penalty on D02 & D12 overly rigid choices)* | *(Yes/No)* |
