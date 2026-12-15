# Scenarios & Decision Key — *Operation Enrollment Shield* (Mepwe Institute of Tekinolojia)

This document is the complete **Hard-Mode Scenario Bank and Decision Key** synced 100% with `prototype/game-data.js`. All **14 interconnected decision points** unfold across a 5-day Online Enrollment Week at fictional **Mepwe Institute of Tekinolojia (MIT)** and map directly to **CompTIA Security+ Chapters 1–5**.

> **Metric Key:** `SEC` = Security Integrity | `CONT` = Enrollment Continuity | `TRUST` = Campus Trust (All start at **75 / 100**).
> **Hard-Mode Design:** Evidence is presented raw without answer spoilers, all 3 choices are plausible and balanced, and optimal choice positions vary across `B` and `C` (`B, C, B, C, B, C, C, B, C, B, B, B, B, C`).

---

## Day 1 — Monday: Pre-Launch Access & Governance (Chapters 1 & 2)

### D01 `[BRANCH B1]` — The Pre-Launch Accreditation Request
- **Day & Time:** DAY 01 · MON, 08:15
- **CompTIA Security+ Alignment:** C1, C2
- **Scenario Context:** Forty-five minutes before Online Enrollment Week opens for 6,500 Mepwe Cardinals, an urgent email marked High Importance arrives from Dean Ricardo Morales requesting temporary Registrar portal access for a visiting accreditation reviewer.
- **Inspectable Evidence Artifacts (2):**
  - **SMTP Headers (EMAIL ARTIFACT):** From: Dr. Ricardo Morales <r.morales@mepwe-edu.example> | To: soc-desk@mepwe.edu.example | Reply-To: accreditation-liaison@mepwe-portal.example | Return-Path: bounce-441@mailrelay-ext.example | Auth-Results: spf=softfail (sender IP 198.51.100.44); dkim=none; dmarc=none | Subject: RE: Accreditation Pre-Launch Registrar Access (Due 08:45)
  - **Policy MIT-POL-04 (IAM DIRECTORY):** Official Domain: mepwe.edu.example | Dean's Office Ext: Internal Directory Ext. x4102 (Secretary: M. Santos) | Standard: Privileged & external accounts require ticket + secondary channel check
- **Choices & Decision Key:**
  - **Option A *(risky)* — Provision a read-only 2-hour Registrar account now to apply least privilege, then open a ticket retroactively**
    - *Delta:* `SEC -18 | CONT +6 | TRUST -5` | *Flag:* `B1_COMPROMISED`
    - *Consequence:* Even a 'read-only' Registrar account gave a spear-phisher full visibility into 6,500 student records and internal portal endpoints! Look closely at the header: 'mepwe-edu.example' is a lookalike domain (missing the dot in mepwe.edu.example), with spf=softfail and an external Reply-To.
    - *Downstream Branch Impact:* BRANCH B1 → COMPROMISED: The attacker now holds valid internal credentials. Expect active logins on Day 2 (D04) and targeted lateral movement on Day 4 (D11).
    - *Security+ Concept:* C1/C2 — Spear-Phishing & Pretexting: Least privilege never substitutes for identity verification! Lookalike domains (mepwe-edu.example vs mepwe.edu.example), spf=softfail, and mismatched Reply-To headers expose spoofed authority.
  - **Option B *(Optimal)* — Hold provisioning, call the Dean's Office on directory ext. x4102 to verify, and require a logged ticket**
    - *Delta:* `SEC +10 | CONT -1 | TRUST +8` | *Flag:* `B1_VERIFIED`
    - *Consequence:* Secretary M. Santos confirms no accreditation reviewer is scheduled today! You caught the lookalike domain (mepwe-edu.example), quarantined the lure, and logged sender IP 198.51.100.44 as an IOC.
    - *Downstream Branch Impact:* BRANCH B1 → VERIFIED: Your logged IOC (198.51.100.44) unlocks early threat-correlation clues in Day 2 (D04 and D06).
    - *Security+ Concept:* C1/C2 — Out-of-Band Verification: Calling an independently verified directory number defeats lookalike domains, Reply-To spoofing, and manufactured urgency.
  - **Option C *(mixed)* — Reply directly to the email asking Dr. Morales to confirm his employee ID and ticket number**
    - *Delta:* `SEC -2 | CONT -8 | TRUST -8` | *Flag:* `B1_DELAYED`
    - *Consequence:* Replying directly sends your response to 'accreditation-liaison@mepwe-portal.example' (the attacker's Reply-To address!), tipping them off to your helpdesk format while leaving other campus staff unwarned and delaying launch communications.
    - *Downstream Branch Impact:* BRANCH B1 → UNREPORTED LURE: Communication delays and an unquarantined campaign create staff friction on Day 2 (D04).
    - *Security+ Concept:* C2 — In-Band vs. Out-of-Band Verification: Never verify a suspicious email by replying to the same thread—Reply-To headers route straight back to the attacker.

### D02 `[LEGITIMATE]` — Urgent Scholarship Batch Clearance Window
- **Day & Time:** DAY 01 · MON, 11:30
- **CompTIA Security+ Alignment:** C1
- **Scenario Context:** Two hours after launch, Registrar Lead Carla Reyes asks for immediate temporary elevation to bulk-upload 6,500 scholarship tuition waivers before the 13:30 automated billing batch runs.
- **Inspectable Evidence Artifacts (2):**
  - **Ticket & Headers (EMAIL + ITSM):** From: Carla Reyes <creyes@mepwe.edu.example> | Reply-To: creyes@mepwe.edu.example | Auth-Results: spf=pass (mepwe.edu.example); dkim=pass (header.d=mepwe.edu.example); dmarc=pass | ITSM Ticket: #INC-4012 — Approved by VP Academic Affairs (Signed SSO) | Requested Scope: POST /api/scholarship-import only (Window: 11:30–13:30)
  - **Campus Chat (SSO DIRECTORY):** Channel: #enrollment-ops (Mepwe SSO Verified) | Member: Carla Reyes · Registrar Lead · Ext. x3310
- **Choices & Decision Key:**
  - **Option A *(mixed)* — Place ticket #INC-4012 in a 24-hour change-freeze hold until the security board reviews it tomorrow**
    - *Delta:* `SEC 0 | CONT -14 | TRUST -12`
    - *Consequence:* Every single authentication indicator (exact domain mepwe.edu.example, SPF/DKIM/DMARC pass, approved ITSM ticket, and SSO chat confirmation) proved this request was legitimate! Blocking it caused 6,500 scholars to receive erroneous tuition bills.
    - *Security+ Concept:* C1 — CIA Balance (Availability): Security must distinguish verified operational needs from attacks. Blindly freezing legitimate work harms Availability and Campus Trust.
  - **Option B *(risky)* — Grant full Registrar DB Admin privileges for the week so Carla can resolve any further billing glitches quickly**
    - *Delta:* `SEC -15 | CONT +6 | TRUST -4`
    - *Consequence:* Although Carla's request was genuine, granting week-long unrestricted DB Admin privileges violates Least Privilege and expands blast radius if her workstation or account is later targeted.
    - *Security+ Concept:* C1 — Principle of Least Privilege: Grant only the minimum permissions needed for the minimum required duration—even for trusted internal staff.
  - **Option C *(Optimal)* — Provision a 2-hour scoped role limited strictly to /api/scholarship-import with full audit logging**
    - *Delta:* `SEC +8 | CONT +10 | TRUST +10`
    - *Consequence:* You verified the authentic domain, SPF/DKIM/DMARC pass, ITSM approval, and secondary channel confirmation. All 6,500 waivers posted cleanly and elevated access auto-expired at 13:30.
    - *Security+ Concept:* C1 — Time-Bound Least Privilege & CIA Alignment: Enabling verified business operations with scoped, audited, expiring rights protects Confidentiality, Integrity, and Availability simultaneously.

### D03 — Helpdesk Authentication Friction at Peak Queue
- **Day & Time:** DAY 01 · MON, 15:45
- **CompTIA Security+ Alignment:** C1, C2
- **Scenario Context:** Six temporary student assistants staffing the Registrar Annex helpdesk say repeated MFA prompts slow down student check-ins. Their shift supervisor proposes two compromises to keep lines moving.
- **Inspectable Evidence Artifacts (2):**
  - **Supervisor Chat (INTERNAL MESSAGE):** From: Helpdesk Shift Supervisor | Terminals: 6 Check-in Stations (Subnet 10.20.14.0/24 · Campus Wi-Fi)
  - **Audit & Network Note (IAM LOGS):** Subnet 10.20.0.0/16: Shared NAT pool for Annex staff & nearby student lounge Wi-Fi | Compliance: FERPA / Data Privacy Act requires per-user access attribution
- **Choices & Decision Key:**
  - **Option A *(risky)* — Keep individual logins but whitelist subnet 10.20.0.0/16 as a 'Trusted Campus Zone' to skip MFA**
    - *Delta:* `SEC -12 | CONT +6 | TRUST -3`
    - *Consequence:* Look at the network telemetry: 10.20.0.0/16 shares a NAT pool with student lounge Wi-Fi! Exempting that subnet from MFA lets anyone on campus Wi-Fi log in with a phished or shoulder-surfed password alone.
    - *Security+ Concept:* C2 — Zero Trust & Network-Based MFA Bypass: Never assume an internal or campus Wi-Fi subnet is trusted enough to waive MFA.
  - **Option B *(Optimal)* — Enforce individual accounts + TOTP/FIDO2 MFA, run a 10-min setup huddle, and tune session timeout to 4 hours**
    - *Delta:* `SEC +10 | CONT -1 | TRUST +5`
    - *Consequence:* Tuning the aggressive 15-minute timeout to 4 hours (with screen-lock) solved the real usability complaint while preserving both individual accountability and MFA protection.
    - *Security+ Concept:* C1/C2 — Usable Security, Non-Repudiation & MFA: Address workflow friction through proper session management instead of removing MFA or sharing accounts.
  - **Option C *(risky)* — Issue one shared 'helpdesk_enroll' account with a 20-character passphrase rotated every morning**
    - *Delta:* `SEC -14 | CONT +8 | TRUST -4`
    - *Consequence:* Even a 20-character daily-rotated shared account destroys individual accountability (non-repudiation)—when an unauthorized grade lookup happens, audit logs cannot tell which of the 6 aides performed it.
    - *Security+ Concept:* C1 — Accountability & Non-Repudiation: Password strength and rotation never fix the loss of per-user attribution caused by shared accounts.

---

## Day 2 — Tuesday: Pervasive Attack Surfaces & Controls (Chapter 2)

### D04 `[BRANCH B2]` — Exposed Staging Endpoint & Perimeter Traffic
- **Day & Time:** DAY 02 · TUE, 09:10
- **CompTIA Security+ Alignment:** C2
- **Scenario Context:** Morning SIEM telemetry detects automated POST traffic hitting a developer staging server (staging-enroll.mepwe.edu.example:8443) cloned from production last week. Developers ask to keep remote access available for bug fixes.
- **Inspectable Evidence Artifacts (2):**
  - **SIEM Access Log (HTTP / FIREWALL):** Host: staging-enroll.mepwe.edu.example:8443 | Source Pool: 198.51.100.44 · 203.0.113.19 · 203.0.113.77
  - **DevOps Note (ARCHITECTURE):** Network: Staging host shares VLAN 10 with PROD-DB (no internal firewall) | Live Portal: Moving staging behind VPN + WAF causes 0 min student portal downtime
- **Choices & Decision Key:**
  - **Option A *(mixed)* — Block 198.51.100.44 at the perimeter firewall and add 10-req/min rate limiting on port 8443**
    - *Delta:* `SEC -6 | CONT +4 | TRUST -2` | *Flag:* `B2_IPBLOCK_ONLY`
    - *Consequence:* Look at the source pool: traffic is already coming from 3 rotating IPs (198.51.100.44, 203.0.113.19, 203.0.113.77). Blocking one IP and keeping an unsegmented staging server public leaves VLAN 10 exposed.
    - *Downstream Branch Impact:* BRANCH B2 → IPBLOCK ONLY: Attackers rotate through proxy IPs and continue probing internal endpoints.
    - *Security+ Concept:* C2 — Weakness of Single-IP Blocklists: Rotating proxy pools trivialize static IP bans; reducing the external attack surface is far stronger.
  - **Option B *(risky)* — Enable HTTP Basic Authentication on port 8443 and defer VLAN changes until Friday's freeze ends**
    - *Delta:* `SEC -18 | CONT +6 | TRUST -8` | *Flag:* `B2_LEFT_OPEN`
    - *Consequence:* Staging still sits publicly reachable on VLAN 10 right alongside the production database with no WAF! Attackers exploit an unpatched staging endpoint to reach internal resources.
    - *Downstream Branch Impact:* BRANCH B2 → LEFT OPEN: Expect internal patch-mirror tampering on Day 3 (D08) and lateral SMB movement on Day 4 (D11).
    - *Security+ Concept:* C2 — Network Segmentation & Attack Surface Reduction: Never leave staging servers with production data on a flat production VLAN.
  - **Option C *(Optimal)* — Remove port 8443 from public NAT, place staging behind Staff VPN + WAF, and segment it off VLAN 10**
    - *Delta:* `SEC +12 | CONT 0 | TRUST +6` | *Flag:* `B2_HARDENED`
    - *Consequence:* You eliminated the public attack surface and segmented staging from PROD-DB—developers resumed over VPN 10 minutes later with zero student impact.
    - *Downstream Branch Impact:* BRANCH B2 → HARDENED: Internal patch mirrors remain clean on Day 3 (D08) and external lateral pivot is blocked.
    - *Security+ Concept:* C2 — Defense-in-Depth: Combining NAT removal, VPN access, WAF inspection, and VLAN segmentation closes both external and lateral attack surfaces.

### D05 — Unclaimed USB Drive in the Registrar Lobby
- **Day & Time:** DAY 02 · TUE, 13:20
- **CompTIA Security+ Alignment:** C2, C5
- **Scenario Context:** A student marshal turns in an unmarked silver USB flash drive found near the Registrar lobby printer, labeled '2026_SCHOLARSHIP_FINAL.xlsx'. The lobby supervisor asks how to handle it.
- **Inspectable Evidence Artifacts (2):**
  - **Physical Intake (HARDWARE REPORT):** Location Found: Registrar Public Lobby Printer | Physical Label: Handwritten tape: '2026_SCHOLARSHIP_FINAL.xlsx' | Asset Tag: None — unbranded USB-A enclosure
  - **Policy MIT-POL-09 (REMOVABLE MEDIA):** Scope: Unknown External Media Handling | Hardware Risk: USB descriptors can emulate HID keyboards independent of AutoRun
- **Choices & Decision Key:**
  - **Option A *(risky)* — Inspect the file list on the offline Windows lobby kiosk since AutoRun is disabled and Defender is current**
    - *Delta:* `SEC -15 | CONT -4 | TRUST -6`
    - *Consequence:* Disabling AutoRun only stops legacy autorun.inf files! The drive presented a BadUSB HID keyboard descriptor and injected an obfuscated PowerShell payload in under 3 seconds, bypassing signature Defender.
    - *Security+ Concept:* C2/C5 — Baiting & BadUSB: Hardware-level HID emulation bypasses AutoRun controls and signature antivirus. Never plug unknown USB drives into production kiosks.
  - **Option B *(Optimal)* — Bag with chain-of-custody, keep off all production hosts, and triage only inside the air-gapped analysis sandbox**
    - *Delta:* `SEC +10 | CONT +2 | TRUST +6`
    - *Consequence:* Air-gapped inspection revealed a malicious LNK/PowerShell dropper disguised with an Excel icon! Chain-of-custody preserved the forensic artifact and prevented a physical intrusion.
    - *Security+ Concept:* C2/C5 — Physical Attack Surface & Quarantine: Baiting leverages curiosity to cross the air-gap; strict physical quarantine and USB GPO blocks neutralize it.
  - **Option C *(risky)* — Plug it into the spare helpdesk PC strictly to quick-format it immediately so no malware can remain**
    - *Delta:* `SEC -12 | CONT -2 | TRUST -5`
    - *Consequence:* The moment a malicious USB device enumerates on a live Windows host—even before you click Format—a BadUSB firmware controller can fire keystrokes and compromise the helpdesk workstation!
    - *Security+ Concept:* C2/C5 — Enumeration-Time Threats: Plugging unknown hardware into a live OS to 'just format it' still exposes the host to malicious USB descriptors.

### D06 — Two Urgent EnrollSoft CVE-2026-0811 Advisories
- **Day & Time:** DAY 02 · TUE, 16:30
- **CompTIA Security+ Alignment:** C2
- **Scenario Context:** Two urgent advisories citing the exact same vulnerability (CVE-2026-0811) arrive at 16:25: an email carrying an emergency ZIP patch and a bulletin inside the EnrollSoft customer portal.
- **Inspectable Evidence Artifacts (2):**
  - **Vendor Email (EMAIL + ATTACHMENT):** From: EnrollSoft PSIRT <psirt@enrollsoft-updates.example> | Attachment: EnrollSoft_CVE2026_0811_Hotfix.zip (contains run_patch.bat) | Code Signing: Unsigned batch script · SHA-256 not listed on vendor portal
  - **Vendor Portal (HTTPS PORTAL):** URL: https://status.enrollsoft.example/advisories/ES-2026-09 | CVE: CVE-2026-0811 (Session Fixation — CVSS 7.8) | Official Fix: Set StrictSameSiteCookies=true in Admin UI -> Security
- **Choices & Decision Key:**
  - **Option A *(risky)* — Scan EnrollSoft_CVE2026_0811_Hotfix.zip with Defender on a test VM and run it if clean to patch faster**
    - *Delta:* `SEC -18 | CONT -6 | TRUST -10`
    - *Consequence:* The attacker piggybacked on a real CVE! Fresh obfuscated batch droppers routinely pass signature Defender scans—and running it installed a persistent backdoor on your web tier.
    - *Security+ Concept:* C2/C5 — Trojanized Patch Lures: Attackers weaponize real CVEs with lookalike domains (enrollsoft-updates.example). Always trust the authenticated primary vendor channel.
  - **Option B *(mixed)* — Hold off on both advisories until Friday evening to avoid any mid-week session disruption**
    - *Delta:* `SEC -8 | CONT -4 | TRUST -6`
    - *Consequence:* You avoided the fake ZIP attachment, but left a real, actively disclosed Session Fixation vulnerability (CVE-2026-0811) open on the live enrollment portal.
    - *Security+ Concept:* C2 — Discriminating Real Advisories from Spoofs: Ignoring genuine vendor mitigations because a spoofed email arrived alongside them leaves known flaws exploitable.
  - **Option C *(Optimal)* — Apply StrictSameSiteCookies=true per the authenticated portal advisory, quarantine the email, and alert IT**
    - *Delta:* `SEC +10 | CONT +4 | TRUST +8`
    - *Consequence:* You closed CVE-2026-0811 cleanly in 2 minutes via the official UI while quarantining the Trojanized ZIP lure across campus mailboxes.
    - *Security+ Concept:* C2 — Authenticated Channel Verification: Cross-checking urgent advisories directly on the vendor's authenticated TLS portal defeats supply-chain phishing.

---

## Day 3 — Wednesday: Fundamentals & Advanced Cryptography (Chapters 3 & 4)

### D07 `[BRANCH B3]` — Payment Portal Certificate Warnings in Student Union
- **Day & Time:** DAY 03 · WED, 09:45
- **CompTIA Security+ Alignment:** C4
- **Scenario Context:** On peak tuition payment morning, dozens of students in the Student Union Cafeteria hit browser errors (NET::ERR_CERT_AUTHORITY_INVALID) on pay.mepwe.edu.example. Students on mobile data and wired labs report no errors.
- **Inspectable Evidence Artifacts (2):**
  - **X.509 Cert Dump (OPENSSL S_CLIENT):** Subject: CN=pay.mepwe.edu.example | Issuer: CN=MIT-FreeWiFi-Proxy, O=Campus Guest | Signature Algo: sha1WithRSAEncryption | Validity: NotBefore: Today 08:00 · NotAfter: +30 days | Wired Lab Issuer: CN=DigiCert TLS RSA SHA256 2020 CA1 (Valid 6 months ago · TLS 1.3)
  - **WLC Telemetry (WIRELESS CONTROLLER):** Visible SSID #1: MIT-Secure-Eduroam (802.1X · Registered APs) | Visible SSID #2: MIT_Campus_FreeWiFi (Open · Unregistered BSSID DE:AD:BE:EF:12:34 · -38 dBm)
- **Choices & Decision Key:**
  - **Option A *(mixed)* — Restart the pay.mepwe.edu.example reverse proxy and flush CDN TLS cache to re-serve the DigiCert chain**
    - *Delta:* `SEC -10 | CONT -6 | TRUST -6` | *Flag:* `B3_ROLLBACK_BLIND`
    - *Consequence:* Look at the evidence: wired labs and mobile data already see the valid DigiCert TLS 1.3 cert! Restarting the healthy payment server caused 15 minutes of avoidable downtime while the rogue Wi-Fi AP kept intercepting students.
    - *Downstream Branch Impact:* BRANCH B3 → BLIND RESTART: The rogue AP remained active in Student Union, exposing student traffic.
    - *Security+ Concept:* C4 — PKI Troubleshooting: When only one Wi-Fi zone sees a self-signed SHA-1 issuer ('MIT-FreeWiFi-Proxy') while wired/cellular sees the real CA, the server isn't broken—an on-path MITM proxy is.
  - **Option B *(risky)* — Push a temporary Wi-Fi onboarding profile trusting 'MIT-FreeWiFi-Proxy' so student browsers stop showing warnings**
    - *Delta:* `SEC -22 | CONT +8 | TRUST -12` | *Flag:* `B3_CERT_BYPASSED`
    - *Consequence:* Installing or trusting an unknown self-signed proxy certificate hands a rogue Wi-Fi attacker silent, warning-free decryption of every student login, session cookie, and tuition payment!
    - *Downstream Branch Impact:* BRANCH B3 → MITM TRUSTED: Harvested sessions trigger forged receipts on Day 4 (D10) and route Mepwe toward Ending C (Silent Compromise).
    - *Security+ Concept:* C4 — Certificate Authority Trust & MITM: Never install an untrusted root CA or bypass X.509 issuer errors—doing so completely breaks TLS Confidentiality and Integrity.
  - **Option C *(Optimal)* — Warn students NEVER to bypass cert errors, direct them to Eduroam/cellular/wired, locate & kill the rogue AP, and verify HSTS**
    - *Delta:* `SEC +14 | CONT -2 | TRUST +8` | *Flag:* `B3_MITM_STOPPED`
    - *Consequence:* Security located and unplugged a rogue Raspberry Pi AP hidden under a cafeteria table within 18 minutes. Enforcing HSTS and steering students to 802.1X Eduroam prevented any credential theft.
    - *Downstream Branch Impact:* BRANCH B3 → MITM STOPPED: Payment sessions and billing tokens remain untampered on Day 4 (D10).
    - *Security+ Concept:* C4 — X.509 Validation, Rogue APs & HSTS: Inspecting the issuer chain, deprecated SHA-1 signature, and wireless BSSID identifies an SSL-stripping MITM attack immediately.

### D08 — Waitlist SQL Patch Integrity Verification
- **Day & Time:** DAY 03 · WED, 13:40
- **CompTIA Security+ Alignment:** C3
- **Scenario Context:** A course-waitlist concurrency bug requires running official migration script enroll_patch_v2.4.sql pulled from the campus local repo mirror. You run an integrity verification command before execution.
- **Inspectable Evidence Artifacts (1):**
  - **Terminal Digest (SHASUM OUTPUT):** Artifact: enroll_patch_v2.4.sql | Local File Size: 42,180 bytes (Manifest Expected: 42,180 bytes) | First 20 Lines: -- EnrollSoft Waitlist Lock Fix v2.4 (valid SQL comments)
- **Choices & Decision Key:**
  - **Option A *(risky)* — Confirm the exact 42,180-byte size, run md5sum + a quick SQL syntax check, and deploy to clear waitlists**
    - *Delta:* `SEC -20 | CONT +4 | TRUST -10`
    - *Consequence:* Look at the last 8 hex characters of the SHA-256 output: manifest ends in 'a41d80e2' while your file ends in 'f79c33b9'! An attacker hid an 'INSERT INTO admin_users' backdoor at line 412 and trimmed whitespace to preserve exact byte length.
    - *Security+ Concept:* C3 — Cryptographic Hashing & Integrity: Exact byte counts and MD5 spot-checks do NOT verify integrity. Any single-bit mismatch in a SHA-256 digest invalidates the file.
  - **Option B *(Optimal)* — Quarantine the local copy, download fresh from the primary signed repo, and require exact SHA-256 + GPG match**
    - *Delta:* `SEC +12 | CONT +4 | TRUST +6`
    - *Consequence:* Sharp eye! Catching the last-8-character digest mismatch ('f79c33b9' vs 'a41d80e2') stopped a whitespace-padded SQL backdoor from entering production. The verified primary copy deployed cleanly.
    - *Security+ Concept:* C3 — SHA-256 & Signed Manifests: Always verify the entire cryptographic hash digest and GPG signature before running production code or migrations.
  - **Option C *(risky)* — Run dos2unix to normalize line endings and proceed since the first 32 hex characters already match**
    - *Delta:* `SEC -16 | CONT +2 | TRUST -8`
    - *Consequence:* Because of the cryptographic Avalanche Effect, a CRLF difference would scramble the ENTIRE hash—not just the last 8 characters (this was a crafted integrity test!). Never proceed on a partial hash match.
    - *Security+ Concept:* C3 — Avalanche Effect & Collision Resistance: Cryptographic hashes are all-or-nothing; partial prefix agreement is never valid verification.

### D09 — Overnight Finance Reconciliation Export
- **Day & Time:** DAY 03 · WED, 16:50
- **CompTIA Security+ Alignment:** C3
- **Scenario Context:** The Finance Office needs student fee data tonight to reconcile 6,500 tuition payments. Their coordinator asks for a fast, secure way to receive student IDs, emails, balances, and portal login verification data.
- **Inspectable Evidence Artifacts (2):**
  - **Finance Ticket (INTERNAL REQUEST):** From: Finance Reconciliation <finance-team@mepwe.edu.example> | Actual Need: Match Student ID + Paid Fee Balance against bank ledger | Requested Format: CSV with IDs, emails, balances + passwords or MD5 hashes
  - **IAM Vault Spec (CRYPTO POLICY):** Password Storage: Salted Argon2id inside IAM (never exported) | File Protection: AES-256 encryption at rest + separate key exchange channel
- **Choices & Decision Key:**
  - **Option A *(risky)* — Export the full CSV inside an AES-256 encrypted ZIP and include the passphrase in the email footer**
    - *Delta:* `SEC -14 | CONT +6 | TRUST -4`
    - *Consequence:* Even military-grade AES-256 offers zero protection if you send the decryption key in the exact same email channel as the ciphertext! Plus, Finance never needed student passwords at all.
    - *Security+ Concept:* C3 — Symmetric Key Distribution: Never transmit a decryption key in-band alongside the encrypted payload; exchange keys out-of-band.
  - **Option B *(risky)* — Exclude plaintext passwords but export unsalted MD5 hashes alongside Student IDs so Finance can cross-check logins**
    - *Delta:* `SEC -16 | CONT +6 | TRUST -6`
    - *Consequence:* Unsalted MD5 hashes are trivially reversed in seconds using rainbow tables and commodity GPUs—turning a reconciliation spreadsheet into a mass credential breach.
    - *Security+ Concept:* C3 — Salted Key-Stretching vs. Unsalted MD5: Never downgrade password representation to unsalted MD5; passwords belong exclusively in salted Argon2id/bcrypt vaults.
  - **Option C *(Optimal)* — Omit all passwords/hashes, export only Student ID & Fee Status encrypted with AES-256 via secure portal, and send the key out-of-band**
    - *Delta:* `SEC +12 | CONT +2 | TRUST +8`
    - *Consequence:* Finance reconciled every bank deposit on time using only the minimal AES-256 ledger, while zero student credentials or hashes ever left IAM.
    - *Security+ Concept:* C3 — Data Minimization, AES-256 & Key Management: Combine strong symmetric encryption with out-of-band key exchange and strict minimization of sensitive fields.

---

## Day 4 — Thursday: Advanced Cryptography & Endpoint Defenses (Chapters 4 & 5)

### D10 — Publicly Committed Signing Key & Unsigned Grant CSV
- **Day & Time:** DAY 04 · THU, 09:20
- **CompTIA Security+ Alignment:** C4
- **Scenario Context:** A secret-scanner reports that Mepwe's RSA-2048 API signing key (mepwe-roster-sign-2025.pem) was pushed to a public GitHub repository 40 minutes ago. Moments later, an external scholarship foundation emails a bulk tuition-grant CSV whose GPG signature fails verification.
- **Inspectable Evidence Artifacts (2):**
  - **Git Secret Scan (KEY EXPOSURE):** Key File: mepwe-roster-sign-2025.pem (RSA-2048 Private Key) | Public Duration: 40 minutes on public GitHub before alert triggered | Developer Note: Dev offers to run git filter-repo + force-push to erase commit
  - **GPG Output (SIGNATURE CHECK):** Sender Email: grants@alumnifoundation.example (SPF: PASS) | Attachment: foundation_grants_2026.csv + foundation_grants_2026.csv.sig
- **Choices & Decision Key:**
  - **Option A *(risky)* — Scrub commit history with git filter-repo + force-push, make the repo private, and accept the grant CSV since SPF passed**
    - *Delta:* `SEC -18 | CONT +6 | TRUST -8`
    - *Consequence:* Look at the clone count: 6 automated bots already cloned the private key within 2 minutes! Erasing Git history never revokes a scraped key—and SPF passing on an email does NOT override a BAD GPG signature on a modified financial CSV.
    - *Security+ Concept:* C4 — Compromise Recovery & Digital Signatures: Once a private key is public, treat it as permanently compromised. Digital signatures prove file integrity and non-repudiation independently of email SPF.
  - **Option B *(Optimal)* — Revoke the exposed key/cert immediately via CRL/OCSP, rotate to a vault-stored key pair, and hold the CSV until re-signed cleanly**
    - *Delta:* `SEC +14 | CONT -2 | TRUST +8`
    - *Consequence:* Immediate CRL/OCSP revocation rendered the scraped key useless across all APIs. Holding the BAD-signature CSV caught an accidental truncation by the foundation, who re-signed a clean batch 20 minutes later.
    - *Security+ Concept:* C4 — CRL/OCSP Revocation, Key Rotation & Non-Repudiation: Revoke and rotate leaked private keys immediately, and never import financial batches failing digital signature verification.
  - **Option C *(risky)* — Schedule key rotation for Friday night's maintenance window and verify the grant CSV manually by checking row totals**
    - *Delta:* `SEC -12 | CONT +4 | TRUST -6`
    - *Consequence:* Leaving a scraped RSA private key valid for 36 hours lets attackers mint valid forged clearances, and manual row-total checks fail to detect swapped recipient student IDs.
    - *Security+ Concept:* C4 — Timely Revocation & Integrity: Delayed rotation leaves an open signing backdoor; manual totals cannot replace cryptographic signature verification.

### D11 `[BRANCH B4]` — Cashier Terminal EDR Process-Tree Alert
- **Day & Time:** DAY 04 · THU, 13:15
- **CompTIA Security+ Alignment:** C5
- **Scenario Context:** Your EDR console raises a High-Severity behavioral alert on WKSTN-CASHIER-04 two minutes after a clerk opened 'Tuition_Refund_Urgent.docm' and clicked 'Enable Content'. The cashier line has 25 students waiting.
- **Inspectable Evidence Artifacts (2):**
  - **EDR Process Tree (TELEMETRY):** Endpoint: WKSTN-CASHIER-04 (VLAN 20 · Mapped to Registrar Share) | Parent File: Tuition_Refund_Urgent.docm (Office Macro Enabled)
  - **Desk Status (IR PLAYBOOK):** Spare Terminal: WKSTN-CASHIER-BACKUP available at counter (5-min swap) | Forensic Note: Volatile RAM holds decrypted PowerShell payload & C2 keys
- **Choices & Decision Key:**
  - **Option A *(risky)* — Hard-power-off WKSTN-CASHIER-04 immediately and reboot into Safe Mode to run an offline antivirus scan**
    - *Delta:* `SEC -14 | CONT +4 | TRUST -6` | *Flag:* `B4_REBOOTED_SPREAD`
    - *Consequence:* Look at the process tree: 'schtasks.exe /create ... /sc onlogon' already installed logon persistence, and pulling power wiped volatile RAM needed to extract the C2 payload! When the terminal re-entered production, persistence resumed encrypting mapped Registrar shares.
    - *Downstream Branch Impact:* BRANCH B4 → PERSISTENCE SPREAD: Secondary endpoints beacon in D12 and Registrar shares lock on Friday (D13).
    - *Security+ Concept:* C5 — Order of Volatility & Persistence: Powering off destroys volatile RAM evidence while scheduled-task persistence survives reboot. Network-isolate first with power ON.
  - **Option B *(Optimal)* — Trigger EDR network isolation (keep power ON for RAM capture), block IOCs campus-wide, and swap to the spare terminal**
    - *Delta:* `SEC +14 | CONT -2 | TRUST +6` | *Flag:* `B4_ISOLATED_CLEAN`
    - *Consequence:* EDR network isolation cut SMB and C2 traffic in 2 seconds before SRV-REGISTRAR-01 was touched, preserved the decrypted PowerShell payload in RAM, and kept payments flowing on the clean spare terminal.
    - *Downstream Branch Impact:* BRANCH B4 → ISOLATED CLEAN: Prevents campus-wide ransomware encryption on Day 4 (D12) and Day 5 (D13).
    - *Security+ Concept:* C5 — EDR Containment & Ransomware Chains: Word -> hidden PowerShell -> 'vssadmin delete shadows' + 'schtasks' is a textbook ransomware chain. Network isolation with power ON is best practice.
  - **Option C *(risky)* — Remotely terminate only the powershell.exe PID so the cashier can finish the rush, then re-image at 17:00**
    - *Delta:* `SEC -26 | CONT +6 | TRUST -14` | *Flag:* `B4_IGNORED_LIVE`
    - *Consequence:* Killing a single PID leaves the scheduled persistence task and spawned child processes active on the live VLAN—allowing ransomware to silently encrypt mapped Cashier & Registrar folders before 17:00!
    - *Downstream Branch Impact:* BRANCH B4 → DROPPER ACTIVE: Escalates directly into a Friday Ransomware Lockout (D13) and threatens Ending D (Enrollment Lockdown).
    - *Security+ Concept:* C5 — Incomplete Containment: Terminating one process without isolating the host fails against multi-stage malware with persistence.

### D12 — Unpatched Advising Fleet & Critical PDF RCE
- **Day & Time:** DAY 04 · THU, 16:10
- **CompTIA Security+ Alignment:** C5, C1
- **Scenario Context:** A rapid vulnerability audit reveals 18 of 24 Registrar and Advising workstations are running an unpatched PDF reader affected by CVE-2026-1142 (CVSS 9.8 RCE) and allow Office macros with a user prompt. 120 walk-in students are queued.
- **Inspectable Evidence Artifacts (1):**
  - **Vuln Audit (ENDPOINT SCAN):** CVE: CVE-2026-1142 (PDF Reader Remote Code Execution · CVSS 9.8) | Current GPO: Office Macros: Enable with notification · No Script Allowlisting | Patch Time: 20 min per host · Staggered 2-wave rollout keeps 9+ desks active
- **Choices & Decision Key:**
  - **Option A *(mixed)* — Force an immediate simultaneous reboot and patch across all 18 workstations right now to close the CVE fastest**
    - *Delta:* `SEC +6 | CONT -18 | TRUST -14`
    - *Consequence:* Patching finished 20 minutes sooner, but kicking 120 students off mid-entry advising forms without notice caused lobby chaos and tanked Enrollment Continuity and Trust.
    - *Security+ Concept:* C1/C5 — Operational Availability in Patch Management: Staggered waves eliminate critical exposure without causing an unnecessary full service outage.
  - **Option B *(Optimal)* — Roll out emergency patches in 2 staggered waves (50% desks live), block Office macros via GPO, and enable Application Allowlisting**
    - *Delta:* `SEC +12 | CONT +2 | TRUST +8`
    - *Consequence:* All 18 endpoints were patched and hardened in 45 minutes while half the advising desks stayed live—neutralizing both the PDF RCE and Office macro vectors smoothly.
    - *Security+ Concept:* C5/C1 — Staggered Patching & Endpoint Hardening: Combining rolling patch waves, GPO macro blocks, and Application Allowlisting balances Security with Availability.
  - **Option C *(risky)* — Rely on the perimeter firewall's IPS signature for CVE-2026-1142 and schedule endpoint patching for semester break**
    - *Delta:* `SEC -16 | CONT +6 | TRUST -8`
    - *Consequence:* Look at the audit note: perimeter IPS cannot inspect encrypted HTTPS downloads or email attachments, and does nothing to block Office macros! Leaving a CVSS 9.8 RCE unpatched is unacceptable.
    - *Security+ Concept:* C5 — Compensating Control Limits: Network IPS never replaces timely endpoint patching and macro hardening for critical client-side RCEs.

---

## Day 5 — Friday: Final Recovery, Verification & Incident Governance (Chapters 1–5)

### D13 — Final-Day Recovery & Backup Integrity Decision
- **Day & Time:** DAY 05 · FRI, 08:30
- **CompTIA Security+ Alignment:** C3, C5
- **Scenario Context:** Four hours remain before Friday's final enrollment cutoff—and Mepwe faces its defining recovery decision before locking rosters.
- **Inspectable Evidence Artifacts (1):**
  - **Recovery Options (BACKUP VAULT):** Source 1: Local SMB: \\NAS-01\nightly_bak (RTO: 10 min · Same SMB subnet · No hash manifest) | Source 2: Offline Vault: mepwe_enroll_thu2300.enc (RTO: 35 min · AES-256 · Air-gapped · SHA-256 verified)
- **Choices & Decision Key:**
  - **Option A *(risky)* — Restore immediately from the local SMB snapshot (10-min RTO) to guarantee zero missed noon deadlines**
    - *Delta:* `SEC -14 | CONT +6 | TRUST -8`
    - *Consequence:* The local SMB backup sat on the same network segment with no SHA-256 integrity manifest—restoring it silently re-introduced corrupted tables and malware persistence straight back into production!
    - *Security+ Concept:* C3/C5 — Backup Integrity & Isolation: Online SMB backups without cryptographic hash verification are prime targets for corruption and re-infection.
  - **Option B *(Optimal)* — Verify the air-gapped AES-256 backup's SHA-256 hash, restore cleanly (35-min RTO), and enforce rate-limiting + MFA**
    - *Delta:* `SEC +12 | CONT +4 | TRUST +10`
    - *Consequence:* The air-gapped, AES-256 encrypted backup matched Thursday's signed SHA-256 manifest and restored cleanly in 35 minutes—beating the noon cutoff with zero persistence and zero ransom paid.
    - *Security+ Concept:* C3/C5 — Immutable Offline Backups: Air-gapped, encrypted, hash-verified backups are the ultimate defense for Availability and Integrity.
  - **Option C *(risky)* — Temporarily disable MFA and login rate-limiting until 12:00 so legitimate students aren't slowed by the traffic spike**
    - *Delta:* `SEC -24 | CONT -10 | TRUST -18`
    - *Consequence:* Disabling MFA and rate-limiting during an active credential-stuffing attack let bots hijack hundreds of student portals, forcing an emergency shutdown.
    - *Security+ Concept:* C5/C1 — Ransomware & Auth Controls: Never fund threat actors or disable core authentication/rate-limiting controls under attack.

### D14 — Executive Disclosure & Post-Incident Governance
- **Day & Time:** DAY 05 · FRI, 16:00
- **CompTIA Security+ Alignment:** C1, C5
- **Scenario Context:** It is 16:00 Friday—one hour before Enrollment Week closes. The Mepwe Institute President convenes an executive review on how to communicate the week's security events and plan next term's budget.
- **Inspectable Evidence Artifacts (1):**
  - **Governance Brief (NIST SP 800-61):** Lifecycle Phase: Post-Incident Activity (Lessons Learned & Evidence Retention) | Regulatory Duty: Data Privacy Act requires factual notice & preserved audit logs
- **Choices & Decision Key:**
  - **Option A *(risky)* — Classify the week's alerts internally as 'scheduled maintenance' and purge verbose SIEM/EDR logs after 24 hours**
    - *Delta:* `SEC -16 | CONT +4 | TRUST -18`
    - *Consequence:* Suppressing incident facts and destroying forensic logs violates ethics, data-privacy compliance, and post-incident learning—triggering severe backlash when discrepancies surface.
    - *Security+ Concept:* C1 — Ethics, Compliance & Evidence Retention: Preserving forensic audit logs and communicating honestly are non-negotiable pillars of security governance.
  - **Option B *(mixed)* — Suspend online enrollment for next term and revert exclusively to manual paper queues until zero-risk software exists**
    - *Delta:* `SEC +2 | CONT -16 | TRUST -12`
    - *Consequence:* Abandoning online enrollment destroys Availability and forces 6,500 Cardinals into multi-day paper lines. Zero-risk software does not exist—cybersecurity manages risk rather than paralyzing operations.
    - *Security+ Concept:* C1 — Risk Management vs. Risk Avoidance: Security controls exist to safely enable institutional missions, not shut them down.
  - **Option C *(Optimal)* — Publish a transparent factual advisory, archive forensic logs for Lessons Learned, and fund ongoing MFA, PKI & quarterly drills**
    - *Delta:* `SEC +10 | CONT +4 | TRUST +12`
    - *Consequence:* Students and faculty praised Mepwe IT's transparency and preparation. The Board approved permanent funding for MFA, PKI monitoring, endpoint hardening, and tabletop drills.
    - *Security+ Concept:* C1/C5 — Post-Incident Activity & Continuous Improvement: Transparent disclosure, retained evidence, and funded controls turn incidents into long-term resilience.

---

## Summary of Endings (4 Distinct Outcomes)

| Ending | Title | Trigger Condition | Educational Lesson |
|---|---|---|---|
| **Ending A** | **Zero-Breach Enrollment** | No critical breach flags (`!B1_COMPROMISED`, `!B2_LEFT_OPEN`, `!B3_CERT_BYPASSED`, `!B4_IGNORED_LIVE`) AND `SEC >= 75`, `CONT >= 60`, `TRUST >= 65` | You balanced Confidentiality, Integrity, and Availability across all five CompTIA Security+ chapters. |
| **Ending B** | **Contained Under Pressure** | No catastrophic shutdown or silent MITM breach, but operational trade-offs or minor missteps kept metrics/flags below Ending A thresholds | Security survived, illustrating why proactive verification, staged patching, and clear communication matter alongside technical controls. |
| **Ending C** | **Silent Compromise** | `B3_CERT_BYPASSED` OR (`B1_COMPROMISED` AND (`B2_LEFT_OPEN` OR `SEC < 60`)) | Availability without Confidentiality and Integrity is a silent failure. Trusting rogue CAs or approving spoofed access creates hidden breaches. |
| **Ending D** | **Enrollment Lockdown** | `B4_IGNORED_LIVE` OR (`B4_REBOOTED_SPREAD` AND `SEC < 50`) OR `SEC < 40` OR `CONT < 30` | Delaying EDR host isolation, ignoring critical patches, or relying on unverified backups turns a containable alert into an institutional crisis. |