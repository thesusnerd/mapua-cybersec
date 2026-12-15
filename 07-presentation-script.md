# Solo Presentation & Live Demo Script — *Operation Enrollment Shield*

**Presenter:** Solo Author  
**Target Duration:** **6 Minutes** (strictly within the required **5–7 minutes** in `proposal.md`)  
**Open Before Starting:**
1. Tab 1: `deliverables/presentation-slides.html` (start on Slide 1)
2. Tab 2: `prototype/index.html` (or `http://localhost:8766/prototype/`), with **SFX: ON** and **Dark Mode** ready

---

## Part 1: Slides Intro (0:00 – 1:15)

### Slide 1 — Title (0:00 – 0:20)
> "Good morning/afternoon, Professor and classmates. For my final cybersecurity project, I chose **Option 03: Cyber Choices**, and I built ***Operation Enrollment Shield*** — an interactive 3D branching cybersecurity simulation game set at a fictional school, **Mepwe Institute of Tekinolojia**, aligned directly with **CompTIA Security+ Chapters 1 to 5**."

### Slide 2 & Slide 3 — Problem, Setting & Objective (0:20 – 0:55)
*(Press `→` to Slide 2, then `→` to Slide 3)*
> "Usually in cybersecurity courses, we learn concepts like phishing headers, SHA-256 hashing, PKI certificates, and ransomware containment separately through lectures and multiple-choice quizzes. In real operations, however, analysts have to read raw logs under deadline pressure while balancing **Confidentiality, Integrity, and Availability**.
>
> In this game, the player steps into the role of a **Junior Security Operations Analyst** defending **Mepwe Institute of Tekinolojia** during its **5-day Online Enrollment Week** for 6,500 students. Every decision shifts three live metrics: **Security Integrity**, **Enrollment Continuity**, and **Campus Trust**."

### Slide 4 & Slide 6 — CompTIA Security+ Alignment & Branching (0:55 – 1:15)
*(Press `→` to Slide 4 briefly, then `→` to Slide 6)*
> "The game exceeds every Option 03 minimum requirement: it has **14 meaningful, hard-mode decisions** spanning **CompTIA Security+ Chapters 1 through 5**, **4 major state-changing branches (`B1`–`B4`)** that mutate later logs, 3D campus status, and choices, and **4 distinct endings**—from *Zero-Breach Enrollment* to *Silent Compromise* and *Enrollment Lockdown*."

---

## Part 2: Live 3D Prototype Walkthrough (1:15 – 5:15)

*(On Slide 7, click **`Open Live 3D Prototype Now ↗`** or switch to your Prototype tab.)*

### 1. Title Screen & Easy Onboarding (1:15 – 1:35)
> "This is the live prototype—it runs 100% offline in any browser with zero backend dependencies. Right on the briefing screen, players get a clean 3-step onboarding guide, an optional anonymous **Tester ID** for our playtesting logs, and **Auto-Save/Resume** if they refresh mid-shift. Let's click **Begin Monday Shift**."

*(Click **`Begin Monday Shift →`**.)*

### 2. Tour the 3D SOC & Play D01 — Branch B1 (1:35 – 2:45)
*(Click **`Expand 3D`** briefly for 5 seconds, drag slightly to orbit, then click **`Compact 3D`**.)*
> "Each card is clearly classified: on the top left is our **interactive Three.js 3D Mepwe Campus Network**—you can drag to orbit, scroll to zoom, and click any building to inspect its VLAN and live status. Notice **Dean & Admin Tower** is pulsing amber as our active incident.
>
> On the right, we have live **CIA Telemetry** with circular gauges, a trajectory chart, and a **Strained/Critical Posture Banner**—and below it, the **Forensic Evidence Inspector**. Notice there are **no red/green answer spoilers** in the logs: players genuinely have to read the raw SMTP headers.
>
> Here in **D01 (Day 1)**, an urgent email appears to come from Dean Morales demanding Registrar access right before launch. If we look closely at the raw headers, the domain is `mepwe-edu.example` with a hyphen instead of `mepwe.edu.example`, `Reply-To` points to an external domain, and `SPF` is `softfail`. If a student doesn't know what `SPF` or `DKIM` means, they can click these **Smart Glossary Chips** right under the evidence..."

*(Click the **`SPF`** chip → show the pre-filtered 46-term Glossary → click **`Back to Shift`**.)*

> "...and look up any Security+ term without losing progress. Also notice the gold **`1 unread evidence tab`** nudge—let's check **`Policy MIT-POL-04`**, which gives us the Dean's official directory extension `x4102`.
>
> All three choices sound plausible—Option 1 tries to apply 'read-only least privilege' without verifying, and Option 3 replies directly to the attacker's `Reply-To` address. Let's pick **Option 2** to verify out-of-band."

*(Click **Choice 2** — let the professor hear the optimal chime!)*

> "Immediately, we get tactile audio feedback, metric deltas, a **3D shockwave** on the Dean Tower, the **`B1 · Dean Phish Verified & IOC Logged`** flag, and a Security+ C1/C2 concept explanation. And in **D02**, we mix in a **100% legitimate** urgent scholarship request—so players cannot cheat by blindly rejecting every alert."

### 3. Live Branch Divergence Demo — D04 via Presenter Mode (2:45 – 3:45)
*(Click **`Presenter: OFF`** → turns **`ON`**. Select **`D04 (Day 2)`**, keep `B1 = B1_VERIFIED`, click **`Apply & Jump`**.)*
> "Now let me demonstrate **how a different earlier choice changes a later event**. Here on **Day 2 (D04)**, attackers are probing an exposed staging server on port `8443`. Because we verified Monday's phish (`B1_VERIFIED`), the green banner shows our Day 1 IOC matched `198.51.100.44` and every login returned `401 FAIL`.
>
> Now watch what happens if I flip **B1** to **`B1_COMPROMISED`** and click **Apply & Jump**."

*(Change `B1` dropdown to **`B1_COMPROMISED`** → click **`Apply & Jump`**.)*

> "Instantly, the exact same Day 2 scene mutates: the **Dean & Admin Tower** turns crimson on the 3D campus, the red callback banner alerts us to credential abuse, the raw SIEM log now shows `POST /admin/login 200 OK user=temp_audit_dean` actively exporting student records, and even **Choice 3** dynamically rewrites to require terminating that live session!"

### 4. Showcase Crypto/PKI (D07) & Endpoint Ransomware Branch (D13) (3:45 – 4:40)
*(Select **`D07 (Day 3)`**, set `B2 = B2_HARDENED`, `B3 = B3_CERT_BYPASSED`, click **`Apply & Jump`**.)*
> "To show our **Chapters 3 & 4 Cryptography** coverage: on **D07**, students hit TLS errors on the payment portal. Inspecting the raw **X.509 Cert Dump** reveals a self-signed `CN=MIT-FreeWiFi-Proxy` using deprecated `SHA-1`—and on the 3D campus, you can see the **green WAF shield** protecting Edge & Staging while a **pulsing red Rogue Wi-Fi AP** intercepts Student Union payments!
>
> Finally, let's jump to **Day 5 (D13)** with **`B4 = B4_IGNORED_LIVE`**."

*(Select **`D13 (Day 5)`**, set `B4 = B4_IGNORED_LIVE`, click **`Apply & Jump`**.)*

> "If a player failed to network-isolate the infected Cashier workstation on Day 4, both **Cashier Endpoints** and **Registrar Core DB** turn crimson on the 3D map, and Friday escalates into a **3 BTC Ransomware Lockout** where you must verify your air-gapped AES-256 backup's SHA-256 hash instead of paying ransom. If you *had* isolated cleanly (`B4_ISOLATED_CLEAN`), ransomware never happens at all!"

### 5. Interactive Story Map & Security+ Debrief (4:40 – 5:30)
*(Click **`Story Map`** in top bar → show the connected SVG flowchart → close it → click **`Debrief`** in Presenter Bar.)*
> "Players can inspect the entire **Interactive SVG Story Map** anytime, and toggle **Light Mode / Dark Mode** or **SFX** in the top bar.
>
> When the shift ends, the **Debrief Screen** shows which of the **4 Endings** they reached, the **exact trigger reason**, a **CompTIA Security+ C1–C5 Radar Chart**, the **5-day CIA Trajectory**, a complete Decision Audit Trail, and a built-in **Playtester Feedback Form** that exports straight into `.md` or `.json` logs for our playtesting evaluation."

---

## Part 3: Closing & Educational Purpose (5:30 – 6:00)

*(Switch back to Slide 10 or stay on Debrief.)*
> "To wrap up: *Operation Enrollment Shield* turns CompTIA Security+ Chapters 1 through 5 from static definitions into active, evidence-based decision-making—complete with 3D spatial context, spoiler-free forensic logs, a 46-term built-in glossary, and ethical, 100% fictional playtesting. Thank you, and I'm ready for any questions!"

---

## Part 4: Top 6 Professor Q&A Cheat-Card

1. **Q: How do you prevent players from just clicking the safest/most restrictive option every time?**  
   *A:* "Two ways: first, I included **verified legitimate urgent requests** like `D02` (where SPF/DKIM/DMARC pass and ITSM `#INC-4012` is signed) and operational trade-offs like `D12` (staggered vs. simultaneous reboot). Second, I tested this in an automated simulation—blindly blocking legitimate work tanks *Enrollment Continuity* below 60, locking you out of Ending A and pushing you into Ending B or D."
2. **Q: Why did you remove color highlights from the Evidence Inspector?**  
   *A:* "In early testing, red/green text inside the logs gave away the answer instantly. Removing spoilers forces players to actually read raw SMTP headers (`mepwe-edu.example`, `spf=softfail`), compare the tail hex of SHA-256 digests (`D08`), and spot `vssadmin` + `schtasks` in EDR logs (`D11`), while the **Smart Glossary Chips** scaffold unfamiliar terms without spoiling the answer."
3. **Q: How does this cover all 5 chapters of CompTIA Security+?**  
   *A:* "Days 1–2 cover **C1** (CIA balance, Least Privilege, Accountability, Governance) and **C2** (Spear-phishing, SPF/DKIM, Zero Trust MFA, WAF/VLAN segmentation, BadUSB); Days 3–4 cover **C3** (SHA-256 integrity, AES-256, out-of-band keys, Argon2id vs. MD5) and **C4** (PKI, X.509 Rogue AP MITM, HSTS, CRL/OCSP revocation, GPG signatures); Days 4–5 cover **C5** (Macros/PowerShell LotL, EDR isolation, Order of Volatility, staggered patching, immutable offline backups)—and the Debrief Radar Chart scores each chapter individually."
4. **Q: Why use a fictional school (*Mepwe Institute of Tekinolojia*) and `.example` domains?**  
   *A:* "To strictly follow the Ethical Project Conduct guideline: no real institution, real people, real domains, or real credentials are used, and all playtester logs use anonymous IDs (`T-01`+) with an informed consent notice."
5. **Q: How did you verify the branching logic has no dead ends or bugs?**  
   *A:* "I ran an automated Node.js sweep testing all **81 combinations** of `B1 × B2 × B3 × B4` across all 14 nodes (**1,134 node-state evaluations**) with zero errors, and verified deterministic reachability for all 4 endings."
6. **Q: Why build it as an offline HTML/Three.js app instead of a cloud app with login?**  
   *A:* "Per the Option 03 scope limit, login backends and cloud deployment add fragility with zero educational gain. Bundling Three.js and our assets locally guarantees 100% offline reliability for classroom playtesting and live demos."
