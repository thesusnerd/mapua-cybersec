# Study Cheatsheet & Answer Key — *Operation Enrollment Shield* (Mepwe Institute of Tekinolojia)

Use this cheatsheet to study **CompTIA Security+ Chapters 1–5** while playing through the 14 tricky scenarios yourself—and to prepare for your professor's technical Q&A!

---

## 1. Decision-by-Decision Cheatsheet (`D01`–`D14`)

> **Pro Tip:** Optimal choices are spread across keys **`2`** and **`3`** (never blindly spam `1`!), and the Evidence Inspector intentionally shows **raw SOC logs with zero color spoilers**.

| Node | Day & Topic | Security+ | Optimal Choice | Hidden Forensic Clue to Spot | Why the Other Two Options Are Traps |
|---|---|---|---|---|---|
| **D01** `[B1]` | Accreditation Request | C1, C2 | **Choice 2 (B)** — Call directory ext. `x4102` (out-of-band) | `r.morales@mepwe-edu.example` (hyphen, NOT `mepwe.edu.example`), `spf=softfail`, mismatched `Reply-To` | **Trap 1:** "Read-only" least privilege still leaks 6,500 records to an unverified phisher. **Trap 3:** Replying directly goes to the attacker's `Reply-To` (in-band check fails!). |
| **D02** `[LEGIT]` | Scholarship Batch Upload | C1 | **Choice 3 (C)** — Grant 2-hour scoped `/api/scholarship-import` role | Exact domain `mepwe.edu.example`, `spf=pass`, `dkim=pass`, `dmarc=pass`, signed ITSM `#INC-4012`, SSO chat match | **Trap 1:** Blanket 24-hr freeze hurts Availability (`CONT -14`) on a 100% legitimate request. **Trap 2:** Week-long full DB Admin violates Least Privilege. |
| **D03** | Helpdesk MFA Pushback | C1, C2 | **Choice 2 (B)** — Individual accounts + MFA + tune idle timeout to 4h | Subnet `10.20.0.0/16` shares NAT with student lounge Wi-Fi; 15-min timeout caused the fatigue | **Trap 1:** Whitelisting `10.20.0.0/16` violates Zero Trust (campus Wi-Fi isn't safe!). **Trap 3:** Even a 20-char daily-rotated shared account destroys individual accountability. |
| **D04** `[B2]` | Exposed Staging `:8443` | C2 | **Choice 3 (C)** — Remove public NAT, put behind VPN + WAF + separate VLAN | 3 rotating source IPs (`198.51.100.44`, `203.0.113.19`, `203.0.113.77`), `waf_attached=false`, `vlan_id=10` = `prod_db_vlan=10` | **Trap 1:** Blocking 1 IP fails against rotating proxy IPs. **Trap 2:** Adding HTTP Basic Auth still leaves staging public on the flat production DB VLAN! |
| **D05** | Lobby USB Flash Drive | C2, C5 | **Choice 2 (B)** — Bag chain-of-custody; air-gapped sandbox only | Unbranded drive labeled `2026_SCHOLARSHIP_FINAL.xlsx` (baiting lure); HID keyboards ignore AutoRun | **Trap 1:** Offline kiosk + AutoRun disabled STILL gets hit by BadUSB HID keystroke injection! **Trap 3:** Plugging into a live PC "just to format" still triggers USB enumeration payloads! |
| **D06** | Competing EnrollSoft Advisories | C2 | **Choice 3 (C)** — Apply portal UI config (`StrictSameSiteCookies=true`) & quarantine email | Both cite real `CVE-2026-0811`, but email is from `enrollsoft-updates.example` with unsigned `.bat`; portal says NEVER emailed ZIPs | **Trap 1:** Obfuscated `.bat` droppers routinely bypass signature Defender scans. **Trap 2:** Ignoring both leaves the real Session Fixation CVE open! |
| **D07** `[B3]` | Student Union TLS Warnings | C4 | **Choice 3 (C)** — Warn never to bypass, steer to Eduroam/cellular, kill rogue AP, verify HSTS | `Issuer: CN=MIT-FreeWiFi-Proxy`, `sha1WithRSAEncryption`, `self-signed`, unregistered BSSID `DE:AD:BE:EF:12:34` while wired sees `DigiCert` TLS 1.3 | **Trap 1:** Server cert is healthy (wired works!)—restarting proxy causes pointless downtime while rogue AP runs. **Trap 2:** Pushing a profile trusting `MIT-FreeWiFi-Proxy` hands the attacker silent MITM decryption (`Ending C`!). |
| **D08** | Waitlist SQL Patch Hash | C3 | **Choice 2 (B)** — Quarantine local copy; pull fresh from primary signed repo + verify SHA-256 & GPG | Manifest ends in **`a41d80e2`**, local file ends in **`f79c33b9`** (exact same `42,180 bytes`!) | **Trap 1:** Byte length can be padded with whitespace, and MD5 doesn't validate a SHA-256 manifest. **Trap 3:** Avalanche Effect means partial prefix matching (`first 32 chars`) is NEVER valid! |
| **D09** | Finance Reconciliation Export | C3 | **Choice 3 (C)** — Omit passwords/hashes, export minimal ID+Fee via AES-256 portal, send key out-of-band | Finance only needs Student ID + Fee Balance (data minimization); passwords stay in `Argon2id` | **Trap 1:** Putting the AES-256 passphrase in the same email footer defeats encryption (in-band key). **Trap 2:** Unsalted MD5 hashes crack in seconds via rainbow tables! |
| **D10** | Leaked Signing Key + Grant CSV | C4 | **Choice 2 (B)** — Revoke via CRL/OCSP immediately, rotate to vault key, hold CSV until re-signed | 6 bots cloned the public GitHub repo in 2 minutes; `gpg --verify` returned `BAD signature` even though email `SPF: PASS` | **Trap 1:** `git filter-repo` + force-push NEVER revokes an already-scraped private key, and SPF != file digital signature! **Trap 3:** Waiting 36h leaves forged-token signing open. |
| **D11** `[B4]` | Cashier EDR Process Tree | C5 | **Choice 2 (B)** — EDR network isolation (power ON for RAM), block IOCs, swap spare PC | `WINWORD -> powershell -Enc -> vssadmin delete shadows /all` AND `schtasks /create /sc onlogon` | **Trap 1:** Pulling power/rebooting destroys volatile RAM forensics while `schtasks` persistence survives reboot! **Trap 3:** Killing only `powershell.exe` leaves persistence & child processes encrypting shares (`Ending D`!). |
| **D12** | Unpatched Fleet (`CVE-2026-1142`) | C5, C1 | **Choice 2 (B)** — 2 staggered waves (50% live), GPO macro block, Application Allowlisting | CVSS 9.8 PDF RCE + Office macros enabled; perimeter IPS cannot inspect HTTPS/email PDFs | **Trap 1:** Rebooting all 18 PCs at once drops 120 queued students (`CONT -18`). **Trap 3:** Perimeter IPS misses encrypted downloads, local attachments, and macros! |
| **D13** | Final-Day Recovery Crisis | C3, C5 | **Choice 2 (B)** — Verify air-gapped AES-256 backup SHA-256 digest & restore cleanly (35-min RTO) | Local SMB share sits on same subnet with no hash manifest; offline vault is air-gapped & hash-verified | **Trap 1:** Faster 10-min local SMB restore re-introduces corruption/persistence. **Trap 3:** Paying 3 BTC ransom or disabling MFA/rate-limiting causes catastrophic failure! |
| **D14** | Executive Closure & Budget | C1, C5 | **Choice 3 (C)** — Transparent factual advisory, archive forensic logs, fund MFA/PKI/drills | NIST SP 800-61 Post-Incident Activity + Data Privacy Act retention duties | **Trap 1:** Hiding incidents and purging logs violates ethics & compliance. **Trap 2:** Canceling online enrollment permanently is Risk Avoidance that destroys Availability. |

---

## 2. CompTIA Security+ Chapters 1–5 Quick Study Traps

### C1 — Introduction to Information Security
- **CIA Balance:** Security is NOT "block everything." Always check if a request is verified (`D02`) and use **staggered controls** (`D12`) so Availability stays intact.
- **Least Privilege vs. Authentication:** Scoping a role to "read-only" (`D01`) does NOT make it safe to grant to an unverified stranger.
- **Accountability / Non-Repudiation:** Never approve shared accounts—even with 20-character daily-rotated passwords (`D03`).

### C2 — Pervasive Attack Surfaces & Controls
- **Email Auth Trio:** Check **exact domain spelling** (`mepwe-edu.example` vs `mepwe.edu.example`), **`Reply-To`**, **`SPF`**, **`DKIM`**, and **`DMARC`**. Always verify **out-of-band**, never by hitting Reply (`D01`).
- **Zero Trust:** Internal or campus Wi-Fi subnets (`10.20.0.0/16`) are NOT trusted zones for bypassing MFA (`D03`).
- **Defense-in-Depth:** Single-IP firewall bans fail against rotating proxies (`D04`). Close public exposure, segment VLANs, and layer VPN + WAF.
- **Physical / BadUSB:** Turning off Windows AutoRun does NOT block BadUSB HID keyboard emulation (`D05`). Never plug unknown drives into live PCs even "just to format."

### C3 — Fundamentals of Cryptography
- **SHA-256 Integrity:** Compare the **entire** hex digest (watch the tail characters in `D08`!). Identical file byte size proves nothing. Never accept partial prefix matches (Avalanche Effect).
- **Symmetric Key Delivery:** AES-256 is strong, but putting the key in the same email as the ZIP makes encryption worthless (`D09`). Always send keys **out-of-band**.
- **Password Hashing:** Never use unsalted **MD5** (rainbow tables crack it in seconds). Always use salted key-stretching (**Argon2id / bcrypt**).

### C4 — Advanced Cryptography (PKI & TLS)
- **X.509 Red Flags:** Untrusted/self-signed **Issuer** (`CN=MIT-FreeWiFi-Proxy`), deprecated **`sha1WithRSAEncryption`**, and sudden new `NotBefore` date when wired/cellular sees the real CA (`DigiCert`) = **Rogue AP MITM** (`D07`). Never install an untrusted root CA profile!
- **Private Key Leaks:** Deleting or force-pushing a Git commit (`git filter-repo`) NEVER revokes a key once public (`D10`). **Revoke (CRL/OCSP) and rotate immediately.**
- **Digital Signatures:** Email `SPF: PASS` only checks the sending mail server—it does NOT replace a failed `gpg --verify` signature on an attached financial file (`D10`).

### C5 — Endpoint Vulnerabilities, Attacks & Defenses
- **Ransomware Process Chain:** `WINWORD.EXE` → hidden encoded `powershell.exe` (Living-off-the-Land) → `vssadmin delete shadows` (kills recovery) + `schtasks /create /sc onlogon` (persistence) (`D11`).
- **Order of Volatility:** **Network-isolate with power ON** via EDR to preserve volatile RAM forensics! Pulling power loses RAM while persistence survives reboot (`D11`).
- **Offline Immutable Backups:** Air-gapped + AES-256 encrypted + SHA-256 hash-verified backups beat faster unverified local SMB shares every time (`D13`).

---

## 3. How to Trigger Each Ending (For Self-Study or Live Demo)

| Ending | Title | Fastest Path to Reach It |
|---|---|---|
| **Ending A** | *Zero-Breach Enrollment* | Pick the Optimal choices (`B, C, B, C, B, C, C, B, C, B, B, B, B, C`) -> `SEC=100, CONT=99, TRUST=100`. |
| **Ending B** | *Contained Under Pressure* | Play optimal overall, but pick the overly rigid Continuity hits on **D02 (Choice 1)** and **D12 (Choice 1)** -> drops Continuity to `55` (`< 60`) while Security stays clean! |
| **Ending C** | *Silent Compromise* | On **D07**, pick **Choice 2 (B)** (push profile trusting `MIT-FreeWiFi-Proxy` -> `B3_CERT_BYPASSED`). |
| **Ending D** | *Enrollment Lockdown* | On **D11**, pick **Choice 3 (C)** (kill only `powershell.exe` PID and wait until 5 PM -> `B4_IGNORED_LIVE`). |
