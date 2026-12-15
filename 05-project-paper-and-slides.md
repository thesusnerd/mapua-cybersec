# Project Paper Draft Outline & Presentation Slide Deck — *Cyber Choices: Operation Enrollment Shield*

This document provides (1) a complete **6-Part Project Paper Outline** matching the exact table in `proposal.md` (with textbook + 4 credible supporting sources), and (2) a **10-Slide Presentation Deck Guide** tailored for a **solo presenter**.

---

## Part 1: Project Paper Structure (Matching `proposal.md` Requirements)

### 1. Introduction
- **Problem Statement:** Traditional lecture and quiz-based cybersecurity instruction teaches foundational security controls in isolation, leaving students underprepared for real-world incidents where they must inspect technical artifacts under time pressure and balance security against operational availability.
- **Intended Audience:** Undergraduate computing/IT students and college learners studying CompTIA Security+ Chapters 1–5.
- **Objectives:**
  1. Design and implement a playable branching cybersecurity simulation (*Operation Enrollment Shield*) with **14 meaningful decisions**, **4 state-changing branches (`B1`–`B4`)**, and **4 distinct endings**.
  2. Ground every scenario in inspectable evidence (email headers, SIEM/firewall logs, X.509 certificates, SHA-256 hashes, EDR process trees) across CompTIA Security+ Chapters 1–5.
  3. Evaluate usability, pacing (20–30 minutes excluding debrief), and educational clarity across **2 playtesting sessions with >=8 external testers**.
  4. Document and implement at least **3 iterative revisions** based on tester observations.
- **Scope & Limitations:** Standalone offline HTML/CSS/JS web simulation for a fictional institution (*Mepwe Institute of Tekinolojia*). Excludes user accounts, online deployment, AI features, and real-world active testing. Classroom sample size (>=8 testers) evaluates usability and perceived learning clarity rather than long-term longitudinal retention.

### 2. Background
- **Core Reference Textbook (CompTIA Security+ Chapters 1–5):**
  - *C1 (Introduction to Information Security):* CIA Triad, risk management, governance, least privilege, accountability, ethical incident disclosure.
  - *C2 (Pervasive Attack Surfaces and Controls):* Spear-phishing/pretexting, MFA, exposed staging portals, network segmentation, WAF, physical/USB baiting, defense-in-depth.
  - *C3 (Fundamentals of Cryptography):* SHA-256 integrity hashing (avalanche effect vs. deprecated MD5), symmetric AES-256 encryption, salted password hashing (Argon2/bcrypt), out-of-band key delivery.
  - *C4 (Advanced Cryptography):* PKI, Certificate Authorities (CA), X.509 inspection, TLS 1.3 vs. rogue-AP MITM attacks, digital signatures (non-repudiation), CRL/OCSP revocation and key rotation.
  - *C5 (Endpoint Vulnerabilities, Attacks, and Defenses):* Malicious Office macros, living-off-the-land PowerShell droppers, ransomware shadow-copy deletion (`vssadmin`), EDR network isolation, order of volatility (RAM preservation), staggered patch management, application allowlisting, and offline immutable backups.
- **Supporting Credible Sources (Cite in APA/IEEE):**
  1. **CompTIA Security+ Study Guide / Course Textbook** *(Insert exact course edition & author used by your professor)*.
  2. **NIST Special Publication 800-61 (Rev. 2 / Rev. 3):** *Computer Security Incident Handling Guide* — Basis for containment, eradication, recovery, and post-incident lessons-learned workflow (`D11`–`D14`).
  3. **NIST Special Publication 800-63B:** *Digital Identity Guidelines: Authentication and Lifecycle Management* — Basis for individual accountability, MFA enforcement, and salted password storage (`D03`, `D09`).
  4. **CISA & MS-ISAC Joint Ransomware Guide:** *Ransomware Prevention and Response Checklist* — Basis for host isolation, offline immutable encrypted backups, and refusing ransom demands (`D11`, `D13`).
  5. **Verizon Data Breach Investigations Report (DBIR):** Empirical grounding for the human element (phishing/pretexting), credential abuse, and unpatched edge/endpoint vulnerabilities (`D01`, `D04`, `D12`).

### 3. Methodology
- **Game Design & Architecture:** Solo development using modular HTML/CSS/JavaScript (`index.html`, `styles.css`, `game-data.js`, `app.js`). Implemented a 3-metric CIA trade-off model (`Security Integrity`, `Enrollment Continuity`, `Campus Trust`) and a 4-flag state machine (`B1`–`B4`) that mutates downstream narrative callbacks, evidence logs, and endings.
- **Anti-Shortcut Design:** Included legitimate operational requests (`D02`, verified vendor portal in `D06`) and Continuity penalties for overly rigid actions so testers cannot achieve Ending A simply by rejecting every alert.
- **Ethical Conduct:** 100% fictional organization, characters, `.example` domains, hashes, and logs. Informed consent statement provided to all testers; anonymous Tester IDs (`T-01`–`T-08+`); voluntary withdrawal permitted; zero real credentials collected.
- **Playtesting & Evaluation Protocol:** Two separate sessions (Session 1 on v1 with 4+ testers -> analyze logs & apply revisions -> Session 2 on v2 with 4+ new testers). Automated in-game timer and `.md`/`.json` playtest log export used to capture objective playtime, paths, and endings alongside qualitative confusion/clarity notes.

### 4. Output and Results *(Populate Playtest Table After Running Sessions 1 & 2)*
- **Completed Artifacts:** Playable web game prototype (`prototype/index.html`), 14-scenario Decision Key (`02-scenarios-and-decision-key.md`), visual Story Map (`03-story-map.md`), Player/Facilitator Guides (`04-guides-and-playtesting.md`), and built-in CompTIA Security+ C1–C5 Debrief engine.
- **Playtesting Findings (Insert Real Session 1 & 2 Data):**
  - Average playtime (target: 20–30 min excluding debrief).
  - Distribution of Endings A, B, C, and D across testers.
  - Most challenging decisions / lowest-scoring Security+ chapters (from exported logs).
- **Revisions Implemented:** Summarize >=3 documented improvements from the Revision Log between v1 and v2 (e.g., metric rebalancing validated by simulation so optimal balanced play reaches Ending A while overly rigid play triggers Ending B; clearer domain comparison cues; Presenter Mode for live defense).

### 5. Discussion
- **Interpretation of Results:** Explain how forcing players to read raw evidence (email headers, X.509 issuer chains, SHA-256 digests, EDR process trees) bridges the gap between memorizing Security+ definitions and making real operational judgments.
- **Connection to Course Modules (C1–C5):** Trace how a single realistic 5-day incident naturally integrates Governance/CIA (C1), Attack Surfaces (C2), Cryptography (C3), PKI/TLS (C4), and Endpoint Containment (C5) into one unified chain.
- **Limitations:** Small classroom tester sample size, single-session observation (no delayed retention re-test), and simplified single-player SOC perspective compared to multi-team enterprise incident response.

### 6. Conclusion and Recommendations
- **Achievements:** Successfully delivered a technically accurate, offline-capable, branching cybersecurity simulation meeting or exceeding every Option 03 requirement (14 decisions, 4 state-changing branches, 4 endings, full Security+ C1–C5 debrief).
- **Recommendations for Future Work:** Add randomized evidence variants for replayability, expand into CompTIA Security+ network/cloud chapters (C6+), and run a formal pre/post knowledge comparison with a larger cohort.

---

## Part 2: Presentation Slide Deck Outline (10 Slides — Solo Presenter)

1. **Slide 1 — Title Slide:** *Cyber Choices: Operation Enrollment Shield* — Option 03 Branching Cybersecurity Simulation Game | Solo Author | Course & Date.
2. **Slide 2 — Problem & Project Goal:** Why isolated quizzes fall short vs. practicing real evidence-based CIA trade-offs under enrollment deadline pressure.
3. **Slide 3 — Setting & Player Objective:** Mepwe Institute of Tekinolojia (MIT), 6,500 students, 5-Day Online Enrollment Week; balancing **Security Integrity**, **Enrollment Continuity**, and **Campus Trust**.
4. **Slide 4 — CompTIA Security+ C1–C5 Alignment:** Clean 5-row table showing which decisions (`D01`–`D14`) and technical artifacts map to Chapters 1–5.
5. **Slide 5 — Game Mechanics & Anti-Shortcut Design:** Evidence Inspector tabs, 3-meter HUD, mixed legitimate vs. malicious requests (`D02`, `D06`) so blind blocking fails.
6. **Slide 6 — Visual Story Map:** Paste the Mermaid Story Map diagram from `03-story-map.md` highlighting the **4 major branches (`B1`–`B4`)** and **4 endings (`A`–`D`)**.
7. **Slide 7 — Live Prototype Demo (5–7 Minutes):** Switch to `prototype/index.html` and follow the timed script in `04-guides-and-playtesting.md`:
   - Play `D01` -> show Evidence Inspector & `B1_VERIFIED`
   - Use **Presenter Mode** on `D04` to flip `B1` from `B1_VERIFIED` -> `B1_COMPROMISED` live!
   - Show `D07` (X.509 MITM Cert) and `D13` (`B4_ISOLATED_CLEAN` vs. `B4_IGNORED_LIVE` Ransomware Lockout)
   - Show interactive **Story Map** and **Security+ C1–C5 Debrief**.
8. **Slide 8 — Playtesting Plan & Revisions:** 2 sessions, >=8 external testers, anonymous consent, playtime verification, and documented revisions.
9. **Slide 9 — Ethical Conduct & Scope Control:** 100% fictional `.example` artifacts, anonymous logs, zero real credentials/malware, clean offline architecture.
10. **Slide 10 — Educational Takeaways & Q&A:** Summary of how *Operation Enrollment Shield* builds practical Security+ judgment; open floor for professor questions.
