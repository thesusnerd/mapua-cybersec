# Story Map — *Cyber Choices: Operation Enrollment Shield*

This Story Map documents the complete narrative flow, all **14 decision points**, the **4 major state-changing branches (`B1`–`B4`)**, how choices alter downstream events and evidence, and the **4 distinct endings**.

---

## 1. Visual Branching Story Map

```mermaid
flowchart TD
    START(["START: Monday 08:00 AM - Mepwe Enrollment Week Opens"]) --> D01

    subgraph DAY1["Day 1 (Monday) - C1 & C2: Access, Policy & Phishing"]
        D01{"D01 [BRANCH B1]: Urgent Dean Override Email"}
        D01 -->|"Verify out-of-band"| F1V["Flag: B1_VERIFIED (Attacker IOC Logged)"]
        D01 -->|"Approve immediately"| F1C["Flag: B1_COMPROMISED (Stolen Admin Account)"]
        D01 -->|"Delay without follow-up"| F1D["Flag: B1_DELAYED (Staff Friction)"]
        F1V --> D02["D02 [LEGIT]: Registrar Scholarship Upload"]
        F1C --> D02
        F1D --> D02
        D02 --> D03["D03: Helpdesk Shared Account & MFA Pushback"]
    end

    D03 --> D04

    subgraph DAY2["Day 2 (Tuesday) - C2: Attack Surfaces & Controls"]
        D04{"D04 [BRANCH B2]: Exposed Staging Portal (Altered by B1)"}
        D04 -->|"VPN + WAF + Segment"| F2H["Flag: B2_HARDENED (Perimeter Locked)"]
        D04 -->|"Single IP Block Only"| F2I["Flag: B2_IPBLOCK_ONLY (Proxy Bypass)"]
        D04 -->|"Leave Staging Open"| F2O["Flag: B2_LEFT_OPEN (Internal Pivot Open)"]
        F2H --> D05["D05: Found Lobby USB Drop"]
        F2I --> D05
        F2O --> D05
        D05 --> D06["D06: Competing Vendor Advisories (IOC Callback from B1)"]
    end

    D06 --> D07

    subgraph DAY3["Day 3 (Wednesday) - C3 & C4: Crypto & PKI"]
        D07{"D07 [BRANCH B3]: Payment Gateway TLS Cert Warning"}
        D07 -->|"Stop Rogue AP + HSTS"| F3S["Flag: B3_MITM_STOPPED (Sessions Safe)"]
        D07 -->|"Tell Users Click Proceed"| F3B["Flag: B3_CERT_BYPASSED (MITM Harvest)"]
        D07 -->|"Blind Server Restart"| F3R["Flag: B3_ROLLBACK_BLIND (MITM Persists)"]
        F3S --> D08["D08: SQL Patch SHA-256 Mismatch (Altered by B2)"]
        F3B --> D08
        F3R --> D08
        D08 --> D09["D09: Finance CSV Export & AES-256 vs MD5"]
    end

    D09 --> D10

    subgraph DAY4["Day 4 (Thursday) - C4 & C5: Keys & Endpoints"]
        D10["D10: Leaked Signing Key & Unsigned Grant (Altered by B3)"]
        D10 --> D11{"D11 [BRANCH B4]: Cashier EDR Ransomware Alert (Altered by B1/B2)"}
        D11 -->|"Isolate Host + Save RAM"| F4C["Flag: B4_ISOLATED_CLEAN (Spread Halted)"]
        D11 -->|"Reboot + Quick AV"| F4R["Flag: B4_REBOOTED_SPREAD (Persistence Active)"]
        D11 -->|"Snooze Alert 4 Hours"| F4I["Flag: B4_IGNORED_LIVE (Subnet Encrypted)"]
        F4C --> D12["D12: Unpatched Fleet & Macro GPO (Altered by B4)"]
        F4R --> D12
        F4I --> D12
    end

    D12 --> D13

    subgraph DAY5["Day 5 (Friday) - C1-C5: Recovery & Disclosure"]
        D13["D13: Final-Day Crisis (Ransomware Lock vs Sync/DDoS based on B4)"]
        D13 --> D14["D14: Executive Disclosure & Long-Term Hardening"]
    end

    D14 --> EVAL{"Evaluate Flags + Final Metrics (SEC, CONT, TRUST)"}

    EVAL -->|"Clean flags + SEC>=75, CONT>=60, TRUST>=65"| ENDA(["ENDING A: Zero-Breach Enrollment"])
    EVAL -->|"No lockdown/silent breach; moderate metrics"| ENDB(["ENDING B: Contained Under Pressure"])
    EVAL -->|"B3_CERT_BYPASSED or unresolved B1 breach"| ENDC(["ENDING C: Silent Compromise"])
    EVAL -->|"B4_IGNORED_LIVE or severe SEC/CONT collapse"| ENDD(["ENDING D: Enrollment Lockdown"])
```

---

## 2. How Each Major Branch Changes Later Events (State-Transition Matrix)

This table explicitly demonstrates compliance with Option 03's branching requirement (*"At least three decisions that change later events, available evidence, or choices"*):

| Branch | Player Decision | Immediate Effect | Downstream Scene / Evidence / Option Changes |
|---|---|---|---|
| **Branch 1 (`D01`)** | **Verify out-of-band** (`B1_VERIFIED`) | Spoofed Dean request blocked; attacker IP/domain logged. | **D04** shows an IOC Match badge confirming zero successful logins; **D06** automatically cross-references the spoofed vendor domain against Monday's IOC! |
| **Branch 1 (`D01`)** | **Approve immediately** (`B1_COMPROMISED`) | Attacker gains temporary Registrar admin account. | **D04** SIEM logs expose an active external login using the spoofed Dean account; **D11** attacker uses stolen staff details to launch active SMB lateral movement toward `SRV-REGISTRAR-01`. |
| **Branch 1 (`D01`)** | **Delay without follow-up** (`B1_DELAYED`) | No credential leaked, but Dean & Registrar lose trust. | **D04** reveals frustrated staff bypassing IT review and exposing staging port `8443` publicly to test changes on their own. |
| **Branch 2 (`D04`)** | **VPN + WAF + VLAN segment** (`B2_HARDENED`) | Public staging attack surface closed cleanly. | **D08** confirms internal patch mirrors were untouched (corruption isolated externally); **D11** attacker cannot pivot directly to DB servers and must rely on a noisy Cashier macro email. |
| **Branch 2 (`D04`)** | **Leave staging open** (`B2_LEFT_OPEN`) | Unpatched staging remains exposed on production VLAN. | **D08** forensic log shows attacker silently tampered with the internal SQL patch mirror overnight; **D11** EDR alert escalates with active lateral SMB probing against `SRV-REGISTRAR-01`. |
| **Branch 3 (`D07`)** | **Stop Rogue AP + Enforce HSTS** (`B3_MITM_STOPPED`) | Rogue self-signed Wi-Fi MITM proxy shut down. | **D10** confirms zero forged payment tokens; keeps **Ending A** achievable. |
| **Branch 3 (`D07`)** | **Tell students "Proceed anyway"** (`B3_CERT_BYPASSED`) | Students submit logins & payments through attacker MITM. | **D10** alert reveals active forged receipt tokens using intercepted session cookies; strongly routes final evaluation into **Ending C (Silent Compromise)**. |
| **Branch 4 (`D11`)** | **Network-Isolate + Preserve RAM** (`B4_ISOLATED_CLEAN`) | PowerShell ransomware dropper contained on single host. | **D12** shows 0 additional infected hosts; **D13** becomes a manageable credential-stuffing & nightly sync recovery rather than a campus ransomware crisis. |
| **Branch 4 (`D11`)** | **Reboot or Snooze EDR Alert** (`B4_REBOOTED_SPREAD` / `B4_IGNORED_LIVE`) | Persistence survives reboot or runs unchecked for 4 hours. | **D12** flags 2 additional Registrar PCs actively beaconing to C2; **D13** escalates into a full **3 BTC Ransomware Lockout** on the Registrar shared folder, risking **Ending D (Enrollment Lockdown)**. |

---

## 3. Chapter Coverage Balance (CompTIA Security+ C1–C5)

| CompTIA Security+ Chapter | Decision Nodes Covering It | Key Artifacts Inspected |
|---|---|---|
| **C1: Introduction to Information Security** | D01, D02, D03, D12, D14 | Campus Policy, Service Ticket, Compliance Brief, CIA Trade-Off Metrics |
| **C2: Pervasive Attack Surfaces & Controls** | D01, D03, D04, D05, D06 | Email Headers (SPF/DKIM/Reply-To), SIEM/Firewall Logs, Lobby USB Drop, Vendor Portal |
| **C3: Fundamentals of Cryptography** | D08, D09, D13 | SHA-256 Digest Comparison, AES-256 vs. Plaintext/MD5 Export, Encrypted Offline Backups |
| **C4: Advanced Cryptography** | D07, D10 | X.509 Certificate Inspector (Issuer, SHA-1 vs. SHA-256, Self-Signed MITM), CRL/OCSP & GPG Signatures |
| **C5: Endpoint Vulnerabilities, Attacks & Defenses** | D05, D11, D12, D13, D14 | EDR Process Tree (`WINWORD` -> `PowerShell` -> `vssadmin`), CVE Scanner, GPO Macro Controls, Host Isolation |

---

## 4. Quick Demo Map (For the 5–7 Minute Professor Presentation)

During the presentation, you are required to **"conduct a 5–7 minute sample playthrough, show how a different choice changes a later event, and explain the educational purpose of your design."**

Use the prototype's built-in **Presenter Mode** toggle to demonstrate this smoothly in under 6 minutes:
1. **Start at D01 (Day 1):** Inspect the spoofed `dean.morales@mepwe-edu-admin.example` email headers -> choose **Verify out-of-band (`B1_VERIFIED`)**.
2. **Jump to D04 (Day 2):** Point out the green callback banner showing your Monday IOC blocked external logins -> choose **VPN + WAF (`B2_HARDENED`)**.
3. **Demonstrate Branch Divergence Live:** Click **Story Map -> Demo Jump -> Switch B1 to "Approve Immediately"** and view **D04** again—the professor immediately sees the SIEM log flip to **`CRITICAL: Active login via spoofed Dean account!`**
4. **Show D07 (Day 3 — Crypto/PKI):** Open the X.509 Certificate Inspector showing the self-signed `CN=MIT-FreeWiFi-Proxy` MITM cert -> choose **Stop Rogue AP**.
5. **Show D11 (Day 4 — Endpoint EDR) & D13 (Day 5):** Show how **Isolate Host (`B4_ISOLATED_CLEAN`)** vs. **Snooze Alert (`B4_IGNORED_LIVE`)** completely transforms Friday's **D13** from a sync recovery into a **Ransomware Lockout** leading to **Ending D** vs. **Ending A**!
6. **Finish on the Debrief Screen:** Show the CompTIA Security+ C1–C5 mastery breakdown and Playtest Export button.
