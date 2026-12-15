# Project Design — *Cyber Choices: Operation Enrollment Shield*

**Student Name:** Sherville A. Valdez  
**Student Number:** 2012103175  
**Subject & Section:** Cybersecurity 1 (ITS-183-01 EM01)  
**Professor:** Nathaniel David M. Alcantara  
**Selected Option:** Option 03 — *Cyber Choices* (Design and Evaluation of a Branching Cybersecurity Simulation Game)  
**Reference Curriculum:** CompTIA Security+ (Chapters 1–5)  
**Format:** Programmed Interactive Web Simulation Game (HTML/CSS/JavaScript — runs offline in any modern browser with zero installation)

---

## 1. Proposal Summary (1–2 Page Proposal Content)

### 1.1 Project Title & Selected Option
**Title:** *Cyber Choices: Operation Enrollment Shield — A Branching Cybersecurity Simulation Game for Campus IT & Student Defenders*  
**Selected Theme:** Option 03 — Cyber Choices (Branching Cybersecurity Simulation Game).

### 1.2 Problem & Intended Audience
- **Problem:** College students and junior IT/student staff routinely learn cybersecurity concepts (CIA triad, phishing indicators, cryptographic hashing, PKI certificates, and endpoint containment) in isolation through lectures and multiple-choice quizzes. However, real security incidents unfold under operational pressure—where defenders must inspect ambiguous evidence, distinguish legitimate urgent requests from attacks, and weigh security controls against uptime and organizational trust.
- **Intended Audience:** Undergraduate computing/IT students and college learners studying introductory-to-intermediate information security (aligned with CompTIA Security+ Chapters 1–5).

### 1.3 Measurable Objectives
1. **Design and build** a complete, playable branching cybersecurity simulation game featuring **14 interconnected decision points** (exceeding the minimum of 12), **4 major state-changing branches** (exceeding the minimum of 3), and **4 distinct endings** (exceeding the minimum of 3), mapped explicitly to CompTIA Security+ Chapters 1–5.
2. **Ensure realistic evidence-based gameplay** where every decision requires inspecting artifacts (email headers, chat logs, firewall logs, X.509 certificates, SHA-256 digests, and EDR alerts) and balancing three competing institutional metrics (*Security Integrity*, *Enrollment Continuity*, and *Campus Trust*) rather than answering isolated multiple-choice questions.
3. **Evaluate usability, clarity, and educational value** through at least **two playtesting sessions** involving **at least eight external testers** (4+ testers per session), achieving an average playtime of **20–30 minutes** (excluding debrief) and >=80% tester agreement that the debrief clarified how their choices connect to Security+ concepts.
4. **Iterate and document** at least three concrete design or content revisions based on playtesting observations (confusing clues, timing, pacing, or unintended shortcuts) in a formal revision log.

### 1.4 Planned Output & Scope
- **In Scope:**
  - Complete standalone web-based playable game (`prototype/index.html`) with inspectable evidence drawers, live organizational status HUD, branching narrative engine, interactive Story Map viewer, Presenter/Demo jump mode (for the 5–7 minute defense), and a CompTIA Security+ Chapter 1–5 Debrief screen with exportable playtest logs.
  - Complete documentation package: Project Design, 14-Scenario Bank & Decision Key, Visual Story Map, Player Instructions, Facilitator/Demo Guide, Playtesting Records & Revision Log templates, and Project Paper outline.
- **Out of Scope (Scope Limit Compliance):**
  - No user accounts/login backend, cloud hosting/database servers, generative AI integrations, or heavy 3D/custom artwork. Focus stays strictly on technical accuracy, realistic artifacts, meaningful branching consequences, and clear instructions.

### 1.5 Connection to CompTIA Security+ (Chapters 1–5)

| Chapter | Core Concepts Integrated into Gameplay | In-Game Application |
|---|---|---|
| **C1: Introduction to Information Security** | CIA Triad (Confidentiality, Integrity, Availability), Risk Management, Governance & Policy, Least Privilege, Threat Actors | Balancing enrollment availability against student record confidentiality; resisting urgency to bypass change-control & verification policy; role-based access scope. |
| **C2: Pervasive Attack Surfaces and Controls** | Spear-Phishing, Pretexting, Credential Reuse, MFA, Physical/USB Drop Risks, Shadow IT / Exposed Admin Ports, WAF, Network Segmentation, Defense-in-Depth | Inspecting spoofed sender headers (`Reply-To` mismatch, lookalike domain), enforcing out-of-band verification, locking down an exposed staging portal, mitigating a lobby USB drop, and applying layered controls. |
| **C3: Fundamentals of Cryptography** | Symmetric (AES-256) vs. Asymmetric Encryption, Cryptographic Hashing (SHA-256) & Integrity Verification, Salted Password Storage (Argon2/bcrypt vs. unsalted MD5), Encryption at Rest vs. in Transit, Key Handling | Verifying SHA-256 checksums of a database migration patch, rejecting plaintext/unsalted CSV credential exports, enforcing encrypted backups and proper key storage (not emailing keys alongside ciphertext). |
| **C4: Advanced Cryptography** | PKI (Public Key Infrastructure), Certificate Authorities (CA), X.509 Certificate Validation (CN/SAN, issuer, expiry, self-signed rogue cert), TLS 1.3 vs. Downgrade/MITM, Digital Signatures & Non-Repudiation, Key Rotation | Investigating a sudden TLS certificate warning on the payment/enrollment gateway, detecting a rogue self-signed proxy certificate (MITM), validating a digitally signed vendor hotfix, and rotating compromised signing/TLS keys. |
| **C5: Endpoint Vulnerabilities, Attacks, and Defenses** | Malicious Macros / PowerShell Droppers, Trojans, Ransomware, Living-off-the-Land (LotL), Privilege Escalation, Unpatched Software, EDR Triage, Host Isolation, Application Allowlisting, Immutable Offline Backups | Analyzing an EDR process-tree alert on the Cashier/Registrar workstation, choosing immediate network isolation vs. disruptive reboot/keeping online, verifying offline immutable backup integrity before recovery, and hardening endpoints post-incident. |

### 1.6 Method for Testing & Evaluation
- **Playtesting Structure:** Two separate sessions with distinct participant groups (**minimum 8 testers total**, e.g., 4–5 testers in Session 1 for v1 prototype, then revisions, then 4–5 testers in Session 2 for v2).
- **Metrics Recorded:** Completion time (target 20–30 min excluding debrief), path/ending reached, points of confusion (rules, UI, evidence interpretation), unintended shortcuts ("always pick the most restrictive option" test), and post-debrief reflection accuracy.
- **Ethical Conduct:**
  - All people, domains (`mepwe-edu.example`, `mepwe-portal-verify.example`), student IDs, hashes, and incidents are **100% fictional**.
  - Testers receive an informed consent notice, may withdraw at any time without penalty, and feedback is recorded anonymously using Tester IDs (`T-01`, `T-02`, ...).
  - Zero real credentials are collected, zero real malware is executed, and zero external systems are probed.

### 1.7 Individual Responsibilities & Weekly Schedule *(Solo Project)*

As an individual project, all roles—coordination, cybersecurity research, narrative & scenario design, web prototype development, playtesting facilitation, and documentation—are managed by the sole author on a phased 6-week schedule:

| Role / Workstream | Responsibilities | Owner |
|---|---|---|
| **Project Coordination & Documentation** | Proposal, project paper, weekly milestones, ethical consent & playtesting logistics | Solo Author |
| **Cybersecurity Research & Content** | CompTIA Security+ C1–C5 accuracy, evidence artifacts, decision key, and debrief explanations | Solo Author |
| **Narrative & Story Map Design** | 5-day storyline, branching logic (`B1`–`B4`), metric balance, and visual Story Map | Solo Author |
| **Prototype Development & QA** | HTML/CSS/JS simulation engine, Evidence Inspector, Story Map viewer, Presenter Mode, and testing | Solo Author |
| **Playtesting & Evaluation** | Facilitating Sessions 1 & 2 (8+ external testers), logging findings, and documenting revisions | Solo Author |

| Week | Milestone | Key Outputs |
|---|---|---|
| **Week 1** | Concept & Proposal | Finalize setting, Security+ C1–C5 alignment, submit 1–2 page proposal |
| **Week 2** | Story Map & Scenario Bank | Complete 14 decision points, 4 branching arcs, 4 endings, and evidence drafts |
| **Week 3** | Prototype v1 Build | Build playable web prototype, verify all branches, metrics, and debrief screen |
| **Week 4** | Playtesting Session 1 & Revisions | Test with 4+ testers, log issues, implement >=3 documented revisions |
| **Week 5** | Playtesting Session 2 & Final Polish | Re-test with 4+ new testers, finalize guides, revision log, and project paper |
| **Week 6** | Final Presentation & Live Demo | Deliver 5–7 minute live playthrough + alternate branch demo to professor |

---

## 2. Detailed Game Design Document

### 2.1 Setting, Narrative Premise & Player Objective
- **Organization:** **Mepwe Institute of Tekinolojia (MIT)** — a mid-sized fictional college launching its newly upgraded **Mepwe Online Enrollment Portal** for 6,500 students.
- **Player Role:** **Junior Security Operations Analyst** assigned to the Campus IT & Security Command Desk for the critical **5-Day Online Enrollment Week** (Monday–Friday).
- **Primary Objective:** Guide Mepwe Institute of Tekinolojia safely through all five days of Enrollment Week—protecting confidential student & financial records (**Confidentiality**), ensuring enrollment/grade rosters remain accurate (**Integrity**), and keeping registration accessible for thousands of students (**Availability**).
- **Developing Threat Narrative:** What starts on Monday as routine pre-launch urgency (a spoofed request from the "Dean's Office" and an exposed staging portal) escalates across the week into a coordinated intrusion attempt combining social engineering, perimeter probing, cryptographic/PKI tampering, and an endpoint ransomware/trojan deployment right before Friday's final tuition & roster lock.

### 2.2 Core Gameplay Loop
1. **Briefing & Context:** Each decision node presents the current Day/Time, the unfolding situation, and any **consequence callbacks** triggered by earlier choices (so players directly *see* how past choices changed the present).
2. **Evidence Inspection:** Before deciding, players inspect 1–3 realistic artifacts in the **Evidence Inspector** (Email with raw headers, Internal Chat, Firewall/Access Log, X.509 Certificate Viewer, File Hash Output, or EDR Process Tree).
3. **Meaningful Decision:** Players choose among 2–3 nuanced actions—including realistic operational trade-offs. **Crucial anti-shortcut design:** Pure "block everything / shut everything down" choices severely hurt *Enrollment Continuity* and *Campus Trust* (and include **legitimate** urgent requests mixed with attacks, so blind rejection fails just as blind approval fails!).
4. **Immediate Feedback & State Update:** The game displays the operational and security outcome, adjusts the 3 metrics, toggles persistent **Story Flags** (for branching scenes), and logs the decision for the final Security+ Debrief.

### 2.3 Tracked Organizational Metrics (0–100 Scale, Starting at 75 each)
1. **Security Integrity (`security`):** Protection of confidentiality, data integrity, credentials, crypto posture, and endpoint health.
2. **Enrollment Continuity (`continuity`):** System uptime, student registration throughput, and meeting the Friday enrollment deadline.
3. **Campus Trust (`trust`):** Confidence of students, faculty, registrar staff, and administration in IT security decisions and transparent communication.

### 2.4 Persistent Branching Flags (State Machine)
Four major decisions set persistent flags that **alter later scenes, change available evidence, unlock/lock choices, and steer endings**:

| Branch ID | Trigger Node | Persistent Flag(s) Set | Downstream Effects on Later Events |
|---|---|---|---|
| **B1** | **D01 (Day 1):** Urgent Dean's Office Registrar Access Request | `B1_VERIFIED` \| `B1_COMPROMISED` \| `B1_DELAYED` | Alters **D04** (whether a suspicious registrar login occurs using stolen access), **D06** (available forensic IOC clues), and **D11** (whether attacker already holds internal credentials). |
| **B2** | **D04 (Day 2):** Exposed Staging Portal & Perimeter Control | `B2_HARDENED` \| `B2_IPBLOCK_ONLY` \| `B2_LEFT_OPEN` | Alters **D08** (whether attacker intercepts internal payment/grade traffic via staging pivot) and **D11** (endpoint attack vector: external lateral movement vs. desperate lobby phishing/macro). |
| **B3** | **D07 (Day 3):** TLS Certificate Warning & Rogue CA / MITM Alert | `B3_MITM_STOPPED` \| `B3_CERT_BYPASSED` \| `B3_ROLLBACK_BLIND` | Alters **D09** (whether tampered tuition/enrollment records exist), **D10** (available key-rotation options), and directly gates whether **Ending C (Silent Compromise)** triggers. |
| **B4** | **D11 (Day 4):** Cashier Workstation EDR Ransomware/PowerShell Alert | `B4_ISOLATED_CLEAN` \| `B4_REBOOTED_SPREAD` \| `B4_IGNORED_LIVE` | Alters **D12** (whether ransomware spreads to the Registrar file share), **D13** (whether clean offline backup restore is available without ransom pressure), and gates **Ending D (Enrollment Lockdown)**. |

### 2.5 Ending Determination Logic (4 Distinct Endings)
Every playthrough evaluates both **critical breach flags** and **final metric thresholds** after Day 5 (D14):
1. **Ending A — *Zero-Breach Enrollment* (Resilient Defense):**
   - Condition: No catastrophic active breach (`!B4_IGNORED_LIVE`, `!B3_CERT_BYPASSED`, `!B1_COMPROMISED` or mitigated) AND `security >= 75`, `continuity >= 60`, `trust >= 65`.
   - Outcome: All 6,500 students enroll safely on schedule; attacker IOCs are handed to campus CERT; Mepwe passes its post-enrollment security audit with commendation.
2. **Ending B — *Contained Under Pressure* (Operational Trade-Off):**
   - Condition: No catastrophic ransomware lockdown or silent record tampering, OR minor compromise was caught and contained late, with `security >= 50` and (`continuity < 60` OR `trust < 65` OR `security < 75`).
   - Outcome: Enrollment completes (possibly with a 24-hour extension or temporary manual queue). No student PII was leaked, but friction or late containment highlights where proactive controls and clearer communication are needed.
3. **Ending C — *Silent Compromise* (Integrity & Confidentiality Breach):**
   - Condition: Portal remained online through Friday, but unresolved data exposure or crypto/certificate bypass occurred (`B3_CERT_BYPASSED` OR (`B1_COMPROMISED` AND `security < 60` AND `!B4_IGNORED_LIVE`)).
   - Outcome: Students think enrollment went smoothly—until Monday's reconciliation audit reveals exfiltrated student PII and tampered scholarship/tuition records. A classic CIA lesson: *Availability without Confidentiality & Integrity is a silent failure.*
4. **Ending D — *Enrollment Lockdown* (Critical Ransomware Shutdown):**
   - Condition: Uncontained endpoint compromise (`B4_IGNORED_LIVE` OR (`B4_REBOOTED_SPREAD` AND `security < 50`)) OR `security < 40` OR `continuity < 30`.
   - Outcome: Ransomware encrypts the Registrar database and Cashier terminals on Friday morning. Enrollment is suspended indefinitely, emergency paper fallback is declared, and Mepwe must issue a formal data-breach notification.

### 2.6 Anti-Shortcut & Legitimate-Request Balance
To satisfy the proposal requirement that players cannot win by blindly rejecting every alert or shutting everything down:
- **D02 (Day 1)** features a **legitimate** urgent Registrar firewall/whitelisting request with valid out-of-band ticket proof and authentic internal domain headers—blocking it unnecessarily penalizes *Continuity* and *Trust*.
- **D06 (Day 2)** includes a **legitimate** digitally signed maintenance script alongside a suspicious lookalike request.
- Overly aggressive "shut down the entire portal for 24 hours" responses hurt *Availability / Continuity* and *Campus Trust*, pushing players away from Ending A into Ending B or D.
