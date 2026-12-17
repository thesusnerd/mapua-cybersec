// Mepwe Institute of Tekinolojia — Operation Enrollment Shield
// Hard-Mode Scenario Engine: 14 Tricky Evidence-Driven Decisions, 4 Branches (B1–B4), 4 Endings
// Aligned with CompTIA Security+ Chapters 1–5 (Raw Forensic Evidence — No Answer Spoilers)

window.GAME_DATA = {
  chapters: {
    C1: { id: "C1", name: "C1: Introduction to Information Security", topics: "CIA Triad, Risk, Governance, Least Privilege, Ethics" },
    C2: { id: "C2", name: "C2: Pervasive Attack Surfaces & Controls", topics: "Phishing/Pretexting, MFA, Segmentation, WAF, Physical/USB Controls" },
    C3: { id: "C3", name: "C3: Fundamentals of Cryptography", topics: "SHA-256 Hashing, AES-256, Salted Passwords, Key Handling" },
    C4: { id: "C4", name: "C4: Advanced Cryptography", topics: "PKI, X.509 Certificates, TLS 1.3/MITM, Digital Signatures, Revocation" },
    C5: { id: "C5", name: "C5: Endpoint Vulnerabilities, Attacks & Defenses", topics: "Macros, PowerShell/Ransomware, EDR Isolation, Patching, Offline Backups" }
  },

  flagMeta: {
    B1_VERIFIED: { label: "B1 · Dean Phish Verified & IOC Logged", tone: "good", branch: "B1" },
    B1_COMPROMISED: { label: "B1 · Spoofed Dean Account Created", tone: "bad", branch: "B1" },
    B1_DELAYED: { label: "B1 · In-Band Reply / Unreported Lure", tone: "warn", branch: "B1" },
    B2_HARDENED: { label: "B2 · Staging Locked (VPN + WAF + VLAN)", tone: "good", branch: "B2" },
    B2_IPBLOCK_ONLY: { label: "B2 · Single-IP Block Bypassed", tone: "warn", branch: "B2" },
    B2_LEFT_OPEN: { label: "B2 · Staging Left Publicly Reachable", tone: "bad", branch: "B2" },
    B3_MITM_STOPPED: { label: "B3 · Rogue Wi-Fi AP Neutralized", tone: "good", branch: "B3" },
    B3_CERT_BYPASSED: { label: "B3 · Rogue Root Cert Trusted (MITM)", tone: "bad", branch: "B3" },
    B3_ROLLBACK_BLIND: { label: "B3 · Proxy Restarted (Rogue AP Active)", tone: "warn", branch: "B3" },
    B4_ISOLATED_CLEAN: { label: "B4 · Host Network-Isolated + RAM Saved", tone: "good", branch: "B4" },
    B4_REBOOTED_SPREAD: { label: "B4 · Hard Rebooted — Persistence Active", tone: "warn", branch: "B4" },
    B4_IGNORED_LIVE: { label: "B4 · Dropper Left Active Until 5 PM", tone: "bad", branch: "B4" }
  },

  nodes: [
    // ================= DAY 1 =================
    {
      id: "D01",
      day: 1,
      dayLabel: "DAY 01 · MON",
      time: "08:15",
      chapters: ["C1", "C2"],
      branchId: "B1",
      towerId: "dean",
      incidentTag: "Suspicious Dean Email",
      title: "The Pre-Launch Accreditation Request",
      narrative: "Forty-five minutes before Online Enrollment Week opens for 6,500 Mepwe Cardinals, an urgent email marked High Importance arrives from Dean Ricardo Morales requesting temporary Registrar portal access for a visiting accreditation reviewer.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D01_CHK_1",
          stepTitle: "Inspect Raw SMTP Headers",
          toolLabel: "MAIL GATEWAY",
          summary: "Examine sender domain spelling, Reply-To, Return-Path, and SPF/DKIM/DMARC authentication results.",
          artifactIndex: 0
        },
        {
          id: "D01_CHK_2",
          stepTitle: "Cross-Check Policy MIT-POL-04",
          toolLabel: "IAM POLICY",
          summary: "Verify official institutional domain format and required provisioning steps for external Registrar accounts.",
          artifactIndex: 1
        },
        {
          id: "D01_CHK_3",
          stepTitle: "Query Campus Directory & Office Ext. x4102",
          toolLabel: "LDAP / PBX",
          summary: "Look up Dr. Morales' canonical email address, official directory extension, and published morning schedule.",
          extraArtifact: {
            tab: "Campus Directory",
            type: "LDAP / PBX LOOKUP",
            badge: "EXT. x4102",
            badgeTone: "",
            meta: [
              ["Canonical Email", "r.morales@mepwe.edu.example"],
              ["Office Extension", "Ext. x4102 — Secretary M. Santos (Line Available)"],
              ["Published Schedule", "08:00–09:00 Academic Council Briefing (Admin Rm 302)"]
            ],
            pre: "$ ldapsearch -x \"(cn=Ricardo Morales)\" mail telephoneNumber\nmail: r.morales@mepwe.edu.example\ntelephoneNumber: +63-2-555-0100 ext. 4102\ndepartment: Office of the Dean, Academic Affairs\nvisitorLog: 0 external accreditation guests registered at Main Gate."
          }
        }
      ],
      getEvidence: () => [
        {
          tab: "SMTP Headers",
          type: "EMAIL ARTIFACT",
          badge: "INBOX · 08:12",
          badgeTone: "",
          meta: [
            ["From", "Dr. Ricardo Morales <r.morales@mepwe-edu.example>"],
            ["To", "soc-desk@mepwe.edu.example"],
            ["Reply-To", "accreditation-liaison@mepwe-portal.example"],
            ["Return-Path", "bounce-441@mailrelay-ext.example"],
            ["Auth-Results", "spf=softfail (sender IP 198.51.100.44); dkim=none; dmarc=none"],
            ["Subject", "RE: Accreditation Pre-Launch Registrar Access (Due 08:45)"]
          ],
          body: "Good morning IT Desk,\n\nI am stepping into the Academic Council briefing and have my phone on silent. Our external CHED/PACUCOA reviewer arrived early and needs a scoped Registrar account before the 09:00 enrollment window opens.\n\nPlease reply with the temporary username and one-time passphrase so he can verify course capacities without holding up launch.\n\nRegards,\nDr. Ricardo Morales\nDean, Academic Affairs"
        },
        {
          tab: "Policy MIT-POL-04",
          type: "IAM DIRECTORY",
          badge: "REFERENCE",
          badgeTone: "",
          meta: [
            ["Official Domain", "mepwe.edu.example"],
            ["Dean's Office Ext", "Internal Directory Ext. x4102 (Secretary: M. Santos)"],
            ["Standard", "Privileged & external accounts require ticket + secondary channel check"]
          ],
          body: "MIT-POL-04 §4.2: Requests for Registrar or administrative access originating over email must be corroborated via an established out-of-band contact prior to provisioning, regardless of requested scope."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Provision a read-only 2-hour Registrar account now to apply least privilege, then open a ticket retroactively",
          desc: "Limit risk via read-only scoping while avoiding a pre-launch bottleneck.",
          deltas: { security: -18, continuity: 6, trust: -5 },
          setFlag: { branch: "B1", value: "B1_COMPROMISED" },
          rating: "risky",
          outcome: "Even a 'read-only' Registrar account gave a spear-phisher full visibility into 6,500 student records and internal portal endpoints! Look closely at the header: 'mepwe-edu.example' is a lookalike domain (missing the dot in mepwe.edu.example), with spf=softfail and an external Reply-To.",
          branchImpact: "BRANCH B1 → COMPROMISED: The attacker now holds valid internal credentials. Expect active logins on Day 2 (D04) and targeted lateral movement on Day 4 (D11).",
          concept: "C1/C2 — Spear-Phishing & Pretexting: Least privilege never substitutes for identity verification! Lookalike domains (mepwe-edu.example vs mepwe.edu.example), spf=softfail, and mismatched Reply-To headers expose spoofed authority."
        },
        {
          id: "B",
          label: "Hold provisioning, call the Dean's Office on directory ext. x4102 to verify, and require a logged ticket",
          desc: "Confirm the request through a trusted secondary channel before creating any account.",
          deltas: { security: 10, continuity: -1, trust: 8 },
          setFlag: { branch: "B1", value: "B1_VERIFIED" },
          rating: "optimal",
          outcome: "Secretary M. Santos confirms no accreditation reviewer is scheduled today! You caught the lookalike domain (mepwe-edu.example), quarantined the lure, and logged sender IP 198.51.100.44 as an IOC.",
          branchImpact: "BRANCH B1 → VERIFIED: Your logged IOC (198.51.100.44) unlocks early threat-correlation clues in Day 2 (D04 and D06).",
          concept: "C1/C2 — Out-of-Band Verification: Calling an independently verified directory number defeats lookalike domains, Reply-To spoofing, and manufactured urgency."
        },
        {
          id: "C",
          label: "Reply directly to the email asking Dr. Morales to confirm his employee ID and ticket number",
          desc: "Request additional verification details over the same email thread before acting.",
          deltas: { security: -2, continuity: -8, trust: -8 },
          setFlag: { branch: "B1", value: "B1_DELAYED" },
          rating: "mixed",
          outcome: "Replying directly sends your response to 'accreditation-liaison@mepwe-portal.example' (the attacker's Reply-To address!), tipping them off to your helpdesk format while leaving other campus staff unwarned and delaying launch communications.",
          branchImpact: "BRANCH B1 → UNREPORTED LURE: Communication delays and an unquarantined campaign create staff friction on Day 2 (D04).",
          concept: "C2 — In-Band vs. Out-of-Band Verification: Never verify a suspicious email by replying to the same thread—Reply-To headers route straight back to the attacker."
        }
      ]
    },

    {
      id: "D02",
      day: 1,
      dayLabel: "DAY 01 · MON",
      time: "11:30",
      chapters: ["C1"],
      towerId: "registrar",
      incidentTag: "Scholarship Batch Ticket",
      title: "Urgent Scholarship Batch Clearance Window",
      narrative: "Two hours after launch, Registrar Lead Carla Reyes asks for immediate temporary elevation to bulk-upload 6,500 scholarship tuition waivers before the 13:30 automated billing batch runs.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D02_CHK_1",
          stepTitle: "Validate Email Auth & ITSM Ticket",
          toolLabel: "ITSM / SMTP",
          summary: "Check sender domain, SPF/DKIM/DMARC alignment, VP approval signature, and requested API endpoint.",
          artifactIndex: 0
        },
        {
          id: "D02_CHK_2",
          stepTitle: "Verify SSO Internal Chat Log",
          toolLabel: "CAMPUS SSO",
          summary: "Confirm secondary-channel identity verification inside the SSO-authenticated operations channel.",
          artifactIndex: 1
        },
        {
          id: "D02_CHK_3",
          stepTitle: "Check Billing Window & RBAC Roles",
          toolLabel: "RBAC MATRIX",
          summary: "Compare available Registrar API roles, expiration behavior, and the 13:30 billing job schedule.",
          extraArtifact: {
            tab: "RBAC Catalog",
            type: "IAM ROLE SPEC",
            badge: "CUTOFF 13:30",
            badgeTone: "",
            meta: [
              ["Scheduled Job", "CRON-BILLING-01 · 13:30 (6,500 scholar tuition assessments)"],
              ["Scoped Role", "role:scholarship_importer (POST /api/scholarship-import · 2h auto-expire)"],
              ["Broad Role", "role:registrar_db_admin (Full DB Read/Write/Drop · manual revoke)"]
            ],
            body: "All scoped API roles write per-request audit records to SIEM. Enrollment Week policy permits VP-signed ITSM tickets when least-privilege scoping is applied."
          }
        }
      ],
      getEvidence: () => [
        {
          tab: "Ticket & Headers",
          type: "EMAIL + ITSM",
          badge: "INBOX · 11:26",
          badgeTone: "",
          meta: [
            ["From", "Carla Reyes <creyes@mepwe.edu.example>"],
            ["Reply-To", "creyes@mepwe.edu.example"],
            ["Auth-Results", "spf=pass (mepwe.edu.example); dkim=pass (header.d=mepwe.edu.example); dmarc=pass"],
            ["ITSM Ticket", "#INC-4012 — Approved by VP Academic Affairs (Signed SSO)"],
            ["Requested Scope", "POST /api/scholarship-import only (Window: 11:30–13:30)"]
          ],
          body: "Hi SOC Team,\n\nPer approved ticket #INC-4012, the Scholarship Committee finalized 6,500 tuition waivers. If these are not imported before the 13:30 billing job, scholars will be assessed full tuition.\n\nPlease enable the scoped 2-hour scholarship-import role only."
        },
        {
          tab: "Campus Chat",
          type: "SSO DIRECTORY",
          badge: "INTERNAL",
          badgeTone: "",
          meta: [
            ["Channel", "#enrollment-ops (Mepwe SSO Verified)"],
            ["Member", "Carla Reyes · Registrar Lead · Ext. x3310"]
          ],
          body: "[11:28] Carla Reyes: Logged #INC-4012 and confirmed verbally with your shift lead on ext. x3310. Ready whenever the 2-hour import role is active."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Place ticket #INC-4012 in a 24-hour change-freeze hold until the security board reviews it tomorrow",
          desc: "Enforce a strict zero-elevation freeze during Day 1 regardless of billing deadlines.",
          deltas: { security: 0, continuity: -14, trust: -12 },
          rating: "mixed",
          outcome: "Every single authentication indicator (exact domain mepwe.edu.example, SPF/DKIM/DMARC pass, approved ITSM ticket, and SSO chat confirmation) proved this request was legitimate! Blocking it caused 6,500 scholars to receive erroneous tuition bills.",
          concept: "C1 — CIA Balance (Availability): Security must distinguish verified operational needs from attacks. Blindly freezing legitimate work harms Availability and Campus Trust."
        },
        {
          id: "B",
          label: "Grant full Registrar DB Admin privileges for the week so Carla can resolve any further billing glitches quickly",
          desc: "Eliminate repeated elevation tickets during Enrollment Week.",
          deltas: { security: -15, continuity: 6, trust: -4 },
          rating: "risky",
          outcome: "Although Carla's request was genuine, granting week-long unrestricted DB Admin privileges violates Least Privilege and expands blast radius if her workstation or account is later targeted.",
          concept: "C1 — Principle of Least Privilege: Grant only the minimum permissions needed for the minimum required duration—even for trusted internal staff."
        },
        {
          id: "C",
          label: "Provision a 2-hour scoped role limited strictly to /api/scholarship-import with full audit logging",
          desc: "Approve the verified ticket under time-boxed least-privilege controls.",
          deltas: { security: 8, continuity: 10, trust: 10 },
          rating: "optimal",
          outcome: "You verified the authentic domain, SPF/DKIM/DMARC pass, ITSM approval, and secondary channel confirmation. All 6,500 waivers posted cleanly and elevated access auto-expired at 13:30.",
          concept: "C1 — Time-Bound Least Privilege & CIA Alignment: Enabling verified business operations with scoped, audited, expiring rights protects Confidentiality, Integrity, and Availability simultaneously."
        }
      ]
    },

    {
      id: "D03",
      day: 1,
      dayLabel: "DAY 01 · MON",
      time: "15:45",
      chapters: ["C1", "C2"],
      towerId: "dean",
      incidentTag: "Helpdesk MFA Queue Friction",
      title: "Helpdesk Authentication Friction at Peak Queue",
      narrative: "Six temporary student assistants staffing the Registrar Annex helpdesk say repeated MFA prompts slow down student check-ins. Their shift supervisor proposes two compromises to keep lines moving.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D03_CHK_1",
          stepTitle: "Review Shift Supervisor Proposals",
          toolLabel: "INTERNAL CHAT",
          summary: "Read both proposed workarounds and note the terminal count and subnet referenced.",
          artifactIndex: 0
        },
        {
          id: "D03_CHK_2",
          stepTitle: "Inspect Subnet NAT & SSO Timeout",
          toolLabel: "IAM / NETOPS",
          summary: "Check who shares subnet 10.20.0.0/16, compliance attribution rules, and current SSO session idle timeout.",
          artifactIndex: 1
        }
      ],
      getEvidence: () => [
        {
          tab: "Supervisor Chat",
          type: "INTERNAL MESSAGE",
          badge: "ANNEX DESK",
          badgeTone: "",
          meta: [
            ["From", "Helpdesk Shift Supervisor"],
            ["Terminals", "6 Check-in Stations (Subnet 10.20.14.0/24 · Campus Wi-Fi)"]
          ],
          body: "We have 80 students waiting. Either (a) let the 6 aides share one strong 20-character account 'helpdesk_enroll' rotated daily, or (b) keep individual accounts but exempt campus subnet 10.20.0.0/16 from MFA prompts."
        },
        {
          tab: "Audit & Network Note",
          type: "IAM LOGS",
          badge: "TELEMETRY",
          badgeTone: "",
          meta: [
            ["Subnet 10.20.0.0/16", "Shared NAT pool for Annex staff & nearby student lounge Wi-Fi"],
            ["Compliance", "FERPA / Data Privacy Act requires per-user access attribution"]
          ],
          body: "Current SSO session idle timeout is set to 15 minutes, forcing aides to re-authenticate frequently. Increasing idle timeout to 4 hours with screen-lock on departure removes most prompt fatigue."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Keep individual logins but whitelist subnet 10.20.0.0/16 as a 'Trusted Campus Zone' to skip MFA",
          desc: "Preserve individual audit logs while removing MFA friction on campus.",
          deltas: { security: -12, continuity: 6, trust: -3 },
          rating: "risky",
          outcome: "Look at the network telemetry: 10.20.0.0/16 shares a NAT pool with student lounge Wi-Fi! Exempting that subnet from MFA lets anyone on campus Wi-Fi log in with a phished or shoulder-surfed password alone.",
          concept: "C2 — Zero Trust & Network-Based MFA Bypass: Never assume an internal or campus Wi-Fi subnet is trusted enough to waive MFA."
        },
        {
          id: "B",
          label: "Enforce individual accounts + TOTP/FIDO2 MFA, run a 10-min setup huddle, and tune session timeout to 4 hours",
          desc: "Fix the root cause of prompt fatigue without weakening authentication or accountability.",
          deltas: { security: 10, continuity: -1, trust: 5 },
          rating: "optimal",
          outcome: "Tuning the aggressive 15-minute timeout to 4 hours (with screen-lock) solved the real usability complaint while preserving both individual accountability and MFA protection.",
          concept: "C1/C2 — Usable Security, Non-Repudiation & MFA: Address workflow friction through proper session management instead of removing MFA or sharing accounts."
        },
        {
          id: "C",
          label: "Issue one shared 'helpdesk_enroll' account with a 20-character passphrase rotated every morning",
          desc: "Use strong password complexity and daily rotation to streamline shift handoffs.",
          deltas: { security: -14, continuity: 8, trust: -4 },
          rating: "risky",
          outcome: "Even a 20-character daily-rotated shared account destroys individual accountability (non-repudiation)—when an unauthorized grade lookup happens, audit logs cannot tell which of the 6 aides performed it.",
          concept: "C1 — Accountability & Non-Repudiation: Password strength and rotation never fix the loss of per-user attribution caused by shared accounts."
        }
      ]
    },

    // ================= DAY 2 =================
    {
      id: "D04",
      day: 2,
      dayLabel: "DAY 02 · TUE",
      time: "09:10",
      chapters: ["C2"],
      branchId: "B2",
      towerId: "edge",
      incidentTag: "Exposed Staging :8443",
      title: "Exposed Staging Endpoint & Perimeter Traffic",
      narrative: "Morning SIEM telemetry detects automated POST traffic hitting a developer staging server (staging-enroll.mepwe.edu.example:8443) cloned from production last week. Developers ask to keep remote access available for bug fixes.",
      getCallback: (state) => {
        if (state.flags.B1 === "B1_COMPROMISED") {
          return {
            tone: "bad",
            title: "BRANCH B1 IMPACT — CREDENTIAL ACTIVITY DETECTED",
            text: "The temporary Registrar account provisioned on Monday appears in this morning's staging access logs from an external IP."
          };
        }
        if (state.flags.B1 === "B1_VERIFIED") {
          return {
            tone: "good",
            title: "BRANCH B1 IMPACT — IOC CORRELATION",
            text: "SIEM flagged source IP 198.51.100.44 as a match to Monday's quarantined phishing header. All authentication attempts from it returned HTTP 401."
          };
        }
        if (state.flags.B1 === "B1_DELAYED") {
          return {
            tone: "warn",
            title: "BRANCH B1 IMPACT — SHADOW EXPOSURE",
            text: "Rushed developers left staging port 8443 open on public NAT overnight while working around Monday's delayed tickets."
          };
        }
        return null;
      },
      getChecks: (state) => {
        const comp = state.flags.B1 === "B1_COMPROMISED";
        const verified = state.flags.B1 === "B1_VERIFIED";
        return [
          {
            id: "D04_CHK_1",
            stepTitle: "Analyze SIEM Perimeter Logs",
            toolLabel: "SIEM / FW",
            summary: "Inspect source IP pool, HTTP response codes, and targeted endpoints on port 8443.",
            artifactIndex: 0
          },
          {
            id: "D04_CHK_2",
            stepTitle: "Inspect VLAN 10 Topology & VPN Plan",
            toolLabel: "NETOPS ARCH",
            summary: "Review staging server adjacency to PROD-DB and the downtime impact of moving behind Staff VPN.",
            artifactIndex: 1
          },
          {
            id: "D04_CHK_3",
            stepTitle: "Probe Active Sessions & NAT Bindings",
            toolLabel: "EDGE PROBE",
            summary: "Check live public NAT rules, WAF attachment, and active external sessions on staging-enroll.",
            extraArtifact: {
              tab: "Edge Probe",
              type: "FIREWALL / SESSION",
              badge: comp ? "ACTIVE SESSION" : "NAT :8443",
              badgeTone: "",
              meta: [
                ["Public NAT Rule", "0.0.0.0/0 -> 10.10.0.44:8443 (WAF: Detached)"],
                ["Internal ACL", "VLAN 10 Flat Routing (Direct TCP reachability to PROD-DB)"],
                ["Session Status", comp ? "1 active external session (user=temp_audit_dean · 198.51.100.44)" : verified ? "0 active external sessions (198.51.100.44 matched D01 IOC)" : "0 active external sessions (3 rotating external IPs observed)"]
              ],
              pre: comp
                ? "$ edge-ctl sessions --host staging-enroll\nSID=9f2a4c  USER=temp_audit_dean  SRC=198.51.100.44  STATE=ESTABLISHED  OUT=482KB\n$ edge-ctl nat-list --port 8443\nALLOW  ANY -> 10.10.0.44:8443  WAF=none  VLAN=10"
                : "$ edge-ctl sessions --host staging-enroll\nACTIVE_EXTERNAL_SESSIONS=0  FAILED_AUTH_15M=320  UNIQUE_IPS=3\n$ edge-ctl nat-list --port 8443\nALLOW  ANY -> 10.10.0.44:8443  WAF=none  VLAN=10"
            }
          }
        ];
      },
      getEvidence: (state) => {
        const comp = state.flags.B1 === "B1_COMPROMISED";
        const loginLine = comp
          ? "[08:52:14] POST /admin/login         200 OK   src=198.51.100.44 user=temp_audit_dean\n[08:53:01] GET  /api/export/students 200 OK   src=198.51.100.44 bytes=482910"
          : "[08:52:14] POST /admin/login         401 FAIL src=198.51.100.44 user=admin (x180)\n[08:53:01] POST /admin/login         401 FAIL src=203.0.113.19  user=registrar (x140)";
        return [
          {
            tab: "SIEM Access Log",
            type: "HTTP / FIREWALL",
            badge: "PORT 8443",
            badgeTone: "",
            meta: [
              ["Host", "staging-enroll.mepwe.edu.example:8443"],
              ["Source Pool", "198.51.100.44 · 203.0.113.19 · 203.0.113.77"]
            ],
            pre: `${loginLine}\n[08:54:12] GET  /backup/db_dump.bak  403 DENY src=203.0.113.77\n[08:55:04] INFO waf_attached=false vlan_id=10 prod_db_vlan=10`
          },
          {
            tab: "DevOps Note",
            type: "ARCHITECTURE",
            badge: "VLAN 10",
            badgeTone: "",
            meta: [
              ["Network", "Staging host shares VLAN 10 with PROD-DB (no internal firewall)"],
              ["Live Portal", "Moving staging behind VPN + WAF causes 0 min student portal downtime"]
            ],
            body: "Option notes: Developers can still reach staging over the Mepwe Staff VPN (10-minute cutover). Enabling HTTP Basic Auth keeps public access without VPN."
          }
        ];
      },
      getChoices: (state) => {
        const comp = state.flags.B1 === "B1_COMPROMISED";
        return [
          {
            id: "A",
            label: "Block 198.51.100.44 at the perimeter firewall and add 10-req/min rate limiting on port 8443",
            desc: "Mitigate the noisy scanner while keeping remote staging access unbroken for developers.",
            deltas: { security: -6, continuity: 4, trust: -2 },
            setFlag: { branch: "B2", value: "B2_IPBLOCK_ONLY" },
            rating: "mixed",
            outcome: "Look at the source pool: traffic is already coming from 3 rotating IPs (198.51.100.44, 203.0.113.19, 203.0.113.77). Blocking one IP and keeping an unsegmented staging server public leaves VLAN 10 exposed.",
            branchImpact: "BRANCH B2 → IPBLOCK ONLY: Attackers rotate through proxy IPs and continue probing internal endpoints.",
            concept: "C2 — Weakness of Single-IP Blocklists: Rotating proxy pools trivialize static IP bans; reducing the external attack surface is far stronger."
          },
          {
            id: "B",
            label: "Enable HTTP Basic Authentication on port 8443 and defer VLAN changes until Friday's freeze ends",
            desc: "Add an extra login layer on staging without touching network routing mid-week.",
            deltas: { security: comp ? -22 : -18, continuity: 6, trust: -8 },
            setFlag: { branch: "B2", value: "B2_LEFT_OPEN" },
            rating: "risky",
            outcome: "Staging still sits publicly reachable on VLAN 10 right alongside the production database with no WAF! Attackers exploit an unpatched staging endpoint to reach internal resources.",
            branchImpact: "BRANCH B2 → LEFT OPEN: Expect internal patch-mirror tampering on Day 3 (D08) and lateral SMB movement on Day 4 (D11).",
            concept: "C2 — Network Segmentation & Attack Surface Reduction: Never leave staging servers with production data on a flat production VLAN."
          },
          {
            id: "C",
            label: comp
              ? "Revoke the active temp_audit_dean session, remove port 8443 from public NAT, and move staging behind VPN + WAF + isolated VLAN"
              : "Remove port 8443 from public NAT, place staging behind Staff VPN + WAF, and segment it off VLAN 10",
            desc: "Apply layered perimeter and segmentation controls with zero student-facing downtime.",
            deltas: { security: 12, continuity: 0, trust: 6 },
            setFlag: { branch: "B2", value: "B2_HARDENED" },
            rating: "optimal",
            outcome: comp
              ? "You severed the active external exfiltration session immediately, closed the public staging exposure, and isolated staging from the production DB VLAN."
              : "You eliminated the public attack surface and segmented staging from PROD-DB—developers resumed over VPN 10 minutes later with zero student impact.",
            branchImpact: "BRANCH B2 → HARDENED: Internal patch mirrors remain clean on Day 3 (D08) and external lateral pivot is blocked.",
            concept: "C2 — Defense-in-Depth: Combining NAT removal, VPN access, WAF inspection, and VLAN segmentation closes both external and lateral attack surfaces."
          }
        ];
      }
    },

    {
      id: "D05",
      day: 2,
      dayLabel: "DAY 02 · TUE",
      time: "13:20",
      chapters: ["C2", "C5"],
      towerId: "cashier",
      incidentTag: "Unclaimed Lobby USB Drive",
      title: "Unclaimed USB Drive in the Registrar Lobby",
      narrative: "A student marshal turns in an unmarked silver USB flash drive found near the Registrar lobby printer, labeled '2026_SCHOLARSHIP_FINAL.xlsx'. The lobby supervisor asks how to handle it.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D05_CHK_1",
          stepTitle: "Review Physical Intake & Triage Hosts",
          toolLabel: "INTAKE LOG",
          summary: "Examine where the unmarked media was discovered and compare the three available inspection stations.",
          artifactIndex: 0
        },
        {
          id: "D05_CHK_2",
          stepTitle: "Check Removable Media Policy MIT-POL-09",
          toolLabel: "SEC POLICY",
          summary: "Verify chain-of-custody requirements and USB hardware descriptor behavior independent of AutoRun.",
          artifactIndex: 1
        }
      ],
      getEvidence: () => [
        {
          tab: "Physical Intake",
          type: "HARDWARE REPORT",
          badge: "LOBBY DESK",
          badgeTone: "",
          meta: [
            ["Location Found", "Registrar Public Lobby Printer"],
            ["Physical Label", "Handwritten tape: '2026_SCHOLARSHIP_FINAL.xlsx'"],
            ["Asset Tag", "None — unbranded USB-A enclosure"]
          ],
          body: "Available workstations: (1) Offline Windows lobby kiosk with updated Defender and AutoRun disabled; (2) Spare helpdesk Windows PC for quick formatting; (3) SecOps air-gapped Linux analysis sandbox."
        },
        {
          tab: "Policy MIT-POL-09",
          type: "REMOVABLE MEDIA",
          badge: "REFERENCE",
          badgeTone: "",
          meta: [
            ["Scope", "Unknown External Media Handling"],
            ["Hardware Risk", "USB descriptors can emulate HID keyboards independent of AutoRun"]
          ],
          body: "MIT-POL-09: Unknown removable media found in public spaces shall be logged in chain-of-custody and excluded from all production/helpdesk hosts."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Inspect the file list on the offline Windows lobby kiosk since AutoRun is disabled and Defender is current",
          desc: "Check for an owner's name without connecting to the campus LAN.",
          deltas: { security: -15, continuity: -4, trust: -6 },
          rating: "risky",
          outcome: "Disabling AutoRun only stops legacy autorun.inf files! The drive presented a BadUSB HID keyboard descriptor and injected an obfuscated PowerShell payload in under 3 seconds, bypassing signature Defender.",
          concept: "C2/C5 — Baiting & BadUSB: Hardware-level HID emulation bypasses AutoRun controls and signature antivirus. Never plug unknown USB drives into production kiosks."
        },
        {
          id: "B",
          label: "Bag with chain-of-custody, keep off all production hosts, and triage only inside the air-gapped analysis sandbox",
          desc: "Follow media quarantine procedure before touching the device.",
          deltas: { security: 10, continuity: 2, trust: 6 },
          rating: "optimal",
          outcome: "Air-gapped inspection revealed a malicious LNK/PowerShell dropper disguised with an Excel icon! Chain-of-custody preserved the forensic artifact and prevented a physical intrusion.",
          concept: "C2/C5 — Physical Attack Surface & Quarantine: Baiting leverages curiosity to cross the air-gap; strict physical quarantine and USB GPO blocks neutralize it."
        },
        {
          id: "C",
          label: "Plug it into the spare helpdesk PC strictly to quick-format it immediately so no malware can remain",
          desc: "Wipe the flash storage right away without opening any files.",
          deltas: { security: -12, continuity: -2, trust: -5 },
          rating: "risky",
          outcome: "The moment a malicious USB device enumerates on a live Windows host—even before you click Format—a BadUSB firmware controller can fire keystrokes and compromise the helpdesk workstation!",
          concept: "C2/C5 — Enumeration-Time Threats: Plugging unknown hardware into a live OS to 'just format it' still exposes the host to malicious USB descriptors."
        }
      ]
    },

    {
      id: "D06",
      day: 2,
      dayLabel: "DAY 02 · TUE",
      time: "16:30",
      chapters: ["C2"],
      towerId: "edge",
      incidentTag: "Dual CVE-2026-0811 Advisories",
      title: "Two Urgent EnrollSoft CVE-2026-0811 Advisories",
      narrative: "Two urgent advisories citing the exact same vulnerability (CVE-2026-0811) arrive at 16:25: an email carrying an emergency ZIP patch and a bulletin inside the EnrollSoft customer portal.",
      getCallback: (state) => {
        if (state.flags.B1 === "B1_VERIFIED") {
          return {
            tone: "good",
            title: "BRANCH B1 IMPACT — INFRASTRUCTURE LINK",
            text: "Passive DNS links 'enrollsoft-updates.example' to the same hosting block (198.51.100.0/24) logged from Monday's phishing campaign."
          };
        }
        return null;
      },
      getChecks: (state) => {
        const verified = state.flags.B1 === "B1_VERIFIED";
        return [
          {
            id: "D06_CHK_1",
            stepTitle: "Inspect Emailed Hotfix & Code Signing",
            toolLabel: "MAIL GATEWAY",
            summary: "Examine the sender domain, attachment contents, and cryptographic signing status of the emailed ZIP.",
            artifactIndex: 0
          },
          {
            id: "D06_CHK_2",
            stepTitle: "Verify Authenticated Vendor Portal",
            toolLabel: "HTTPS PORTAL",
            summary: "Read advisory ES-2026-09 on the vendor's authenticated TLS portal and compare its remediation steps.",
            artifactIndex: 1
          },
          {
            id: "D06_CHK_3",
            stepTitle: "Run Passive DNS Domain Comparison",
            toolLabel: "THREAT INTEL",
            summary: "Compare domain registration age and hosting IP blocks for both vendor domains.",
            extraArtifact: {
              tab: "Passive DNS",
              type: "WHOIS / DNS",
              badge: verified ? "CIDR MATCH" : "DOMAIN DIFF",
              badgeTone: "",
              meta: [
                ["status.enrollsoft.example", "Registered 2019-04-11 · Org: EnrollSoft Corp · TLS Valid"],
                ["enrollsoft-updates.example", "Registered 2 days ago · Privacy Proxy · A 198.51.100.52"],
                ["IOC Correlation", verified ? "198.51.100.52 shares /24 subnet with D01 logged IP 198.51.100.44" : "No prior internal IOC match on record"]
              ],
              pre: "$ dig +short enrollsoft-updates.example A\n198.51.100.52\n$ dig +short status.enrollsoft.example A\n192.0.2.88 (AS64512 EnrollSoft-Prod)"
            }
          }
        ];
      },
      getEvidence: () => [
        {
          tab: "Vendor Email",
          type: "EMAIL + ATTACHMENT",
          badge: "16:24",
          badgeTone: "",
          meta: [
            ["From", "EnrollSoft PSIRT <psirt@enrollsoft-updates.example>"],
            ["Attachment", "EnrollSoft_CVE2026_0811_Hotfix.zip (contains run_patch.bat)"],
            ["Code Signing", "Unsigned batch script · SHA-256 not listed on vendor portal"]
          ],
          body: "Urgent Mitigation for CVE-2026-0811 (Session Fixation):\nExtract and execute run_patch.bat as Administrator on your web tier within 30 minutes to prevent active exploitation."
        },
        {
          tab: "Vendor Portal",
          type: "HTTPS PORTAL",
          badge: "TLS · AUTH",
          badgeTone: "",
          meta: [
            ["URL", "https://status.enrollsoft.example/advisories/ES-2026-09"],
            ["CVE", "CVE-2026-0811 (Session Fixation — CVSS 7.8)"],
            ["Official Fix", "Set StrictSameSiteCookies=true in Admin UI -> Security"]
          ],
          body: "Advisory #ES-2026-09:\nMitigate CVE-2026-0811 by enabling StrictSameSiteCookies=true inside the Admin Security panel. Note: EnrollSoft distributes binaries exclusively through signed portal packages, never via email attachments."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Scan EnrollSoft_CVE2026_0811_Hotfix.zip with Defender on a test VM and run it if clean to patch faster",
          desc: "Verify the emailed hotfix with antivirus before deploying to production.",
          deltas: { security: -18, continuity: -6, trust: -10 },
          rating: "risky",
          outcome: "The attacker piggybacked on a real CVE! Fresh obfuscated batch droppers routinely pass signature Defender scans—and running it installed a persistent backdoor on your web tier.",
          concept: "C2/C5 — Trojanized Patch Lures: Attackers weaponize real CVEs with lookalike domains (enrollsoft-updates.example). Always trust the authenticated primary vendor channel."
        },
        {
          id: "B",
          label: "Hold off on both advisories until Friday evening to avoid any mid-week session disruption",
          desc: "Freeze all security configuration changes during live enrollment.",
          deltas: { security: -8, continuity: -4, trust: -6 },
          rating: "mixed",
          outcome: "You avoided the fake ZIP attachment, but left a real, actively disclosed Session Fixation vulnerability (CVE-2026-0811) open on the live enrollment portal.",
          concept: "C2 — Discriminating Real Advisories from Spoofs: Ignoring genuine vendor mitigations because a spoofed email arrived alongside them leaves known flaws exploitable."
        },
        {
          id: "C",
          label: "Apply StrictSameSiteCookies=true per the authenticated portal advisory, quarantine the email, and alert IT",
          desc: "Follow only the authenticated primary vendor channel and block the spoofed domain.",
          deltas: { security: 10, continuity: 4, trust: 8 },
          rating: "optimal",
          outcome: "You closed CVE-2026-0811 cleanly in 2 minutes via the official UI while quarantining the Trojanized ZIP lure across campus mailboxes.",
          concept: "C2 — Authenticated Channel Verification: Cross-checking urgent advisories directly on the vendor's authenticated TLS portal defeats supply-chain phishing."
        }
      ]
    },

    // ================= DAY 3 =================
    {
      id: "D07",
      day: 3,
      dayLabel: "DAY 03 · WED",
      time: "09:45",
      chapters: ["C4"],
      branchId: "B3",
      towerId: "union",
      incidentTag: "Rogue Wi-Fi Cert Alert",
      title: "Payment Portal Certificate Warnings in Student Union",
      narrative: "On peak tuition payment morning, dozens of students in the Student Union Cafeteria hit browser errors (NET::ERR_CERT_AUTHORITY_INVALID) on pay.mepwe.edu.example. Students on mobile data and wired labs report no errors.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D07_CHK_1",
          stepTitle: "Inspect OpenSSL X.509 Cert Dump",
          toolLabel: "OPENSSL CLI",
          summary: "Compare the Issuer CN, signature algorithm, and validity dates seen on Union Wi-Fi versus wired labs.",
          artifactIndex: 0
        },
        {
          id: "D07_CHK_2",
          stepTitle: "Run WLC Rogue BSSID Scan",
          toolLabel: "WLC RF SCAN",
          summary: "Inspect visible SSIDs, BSSID registration status, and signal strength inside the Student Union.",
          artifactIndex: 1
        },
        {
          id: "D07_CHK_3",
          stepTitle: "Probe Payment Server TLS & HSTS from Core",
          toolLabel: "TLS PROBE",
          summary: "Verify whether pay.mepwe.edu.example presents a valid certificate chain and HSTS header from the wired core.",
          extraArtifact: {
            tab: "Core TLS Probe",
            type: "WIRED / CELLULAR",
            badge: "TLS 1.3 · OK",
            badgeTone: "",
            meta: [
              ["Probe Origin", "Campus Wired Core & External Mobile Carrier"],
              ["Presented Issuer", "CN=DigiCert TLS RSA SHA256 2020 CA1 (Chain Valid)"],
              ["HSTS Header", "max-age=31536000; includeSubDomains"]
            ],
            pre: "$ curl -sI https://pay.mepwe.edu.example | grep -iE \"HTTP|strict-transport\"\nHTTP/2 200\nstrict-transport-security: max-age=31536000; includeSubDomains\n\n# Wired/Cellular Handshake: TLSv1.3 · AEAD-AES256-GCM · Verify return code: 0 (ok)"
          }
        }
      ],
      getEvidence: () => [
        {
          tab: "X.509 Cert Dump",
          type: "OPENSSL S_CLIENT",
          badge: "UNION WI-FI",
          badgeTone: "",
          meta: [
            ["Subject", "CN=pay.mepwe.edu.example"],
            ["Issuer", "CN=MIT-FreeWiFi-Proxy, O=Campus Guest"],
            ["Signature Algo", "sha1WithRSAEncryption"],
            ["Validity", "NotBefore: Today 08:00 · NotAfter: +30 days"],
            ["Wired Lab Issuer", "CN=DigiCert TLS RSA SHA256 2020 CA1 (Valid 6 months ago · TLS 1.3)"]
          ],
          pre: "verify error:num=18:self-signed certificate\nProtocol  : TLSv1.2\nCipher    : ECDHE-RSA-AES128-SHA"
        },
        {
          tab: "WLC Telemetry",
          type: "WIRELESS CONTROLLER",
          badge: "STUDENT UNION",
          badgeTone: "",
          meta: [
            ["Visible SSID #1", "MIT-Secure-Eduroam (802.1X · Registered APs)"],
            ["Visible SSID #2", "MIT_Campus_FreeWiFi (Open · Unregistered BSSID DE:AD:BE:EF:12:34 · -38 dBm)"]
          ],
          body: "All error reports originate from devices connected to 'MIT_Campus_FreeWiFi' inside the Student Union Cafeteria."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Restart the pay.mepwe.edu.example reverse proxy and flush CDN TLS cache to re-serve the DigiCert chain",
          desc: "Refresh the server's certificate chain in case an intermediate cert dropped.",
          deltas: { security: -10, continuity: -6, trust: -6 },
          setFlag: { branch: "B3", value: "B3_ROLLBACK_BLIND" },
          rating: "mixed",
          outcome: "Look at the evidence: wired labs and mobile data already see the valid DigiCert TLS 1.3 cert! Restarting the healthy payment server caused 15 minutes of avoidable downtime while the rogue Wi-Fi AP kept intercepting students.",
          branchImpact: "BRANCH B3 → BLIND RESTART: The rogue AP remained active in Student Union, exposing student traffic.",
          concept: "C4 — PKI Troubleshooting: When only one Wi-Fi zone sees a self-signed SHA-1 issuer ('MIT-FreeWiFi-Proxy') while wired/cellular sees the real CA, the server isn't broken—an on-path MITM proxy is."
        },
        {
          id: "B",
          label: "Push a temporary Wi-Fi onboarding profile trusting 'MIT-FreeWiFi-Proxy' so student browsers stop showing warnings",
          desc: "Eliminate the browser certificate error quickly to clear the tuition queue.",
          deltas: { security: -22, continuity: 8, trust: -12 },
          setFlag: { branch: "B3", value: "B3_CERT_BYPASSED" },
          rating: "risky",
          outcome: "Installing or trusting an unknown self-signed proxy certificate hands a rogue Wi-Fi attacker silent, warning-free decryption of every student login, session cookie, and tuition payment!",
          branchImpact: "BRANCH B3 → MITM TRUSTED: Harvested sessions trigger forged receipts on Day 4 (D10) and route Mepwe toward Ending C (Silent Compromise).",
          concept: "C4 — Certificate Authority Trust & MITM: Never install an untrusted root CA or bypass X.509 issuer errors—doing so completely breaks TLS Confidentiality and Integrity."
        },
        {
          id: "C",
          label: "Warn students NEVER to bypass cert errors, direct them to Eduroam/cellular/wired, locate & kill the rogue AP, and verify HSTS",
          desc: "Isolate the physical on-path attacker while keeping verified payment channels online.",
          deltas: { security: 14, continuity: -2, trust: 8 },
          setFlag: { branch: "B3", value: "B3_MITM_STOPPED" },
          rating: "optimal",
          outcome: "Security located and unplugged a rogue Raspberry Pi AP hidden under a cafeteria table within 18 minutes. Enforcing HSTS and steering students to 802.1X Eduroam prevented any credential theft.",
          branchImpact: "BRANCH B3 → MITM STOPPED: Payment sessions and billing tokens remain untampered on Day 4 (D10).",
          concept: "C4 — X.509 Validation, Rogue APs & HSTS: Inspecting the issuer chain, deprecated SHA-1 signature, and wireless BSSID identifies an SSL-stripping MITM attack immediately."
        }
      ]
    },

    {
      id: "D08",
      day: 3,
      dayLabel: "DAY 03 · WED",
      time: "13:40",
      chapters: ["C3"],
      towerId: "registrar",
      incidentTag: "SQL Hash Discrepancy",
      title: "Waitlist SQL Patch Integrity Verification",
      narrative: "A course-waitlist concurrency bug requires running official migration script enroll_patch_v2.4.sql pulled from the campus local repo mirror. You run an integrity verification command before execution.",
      getCallback: (state) => {
        if (state.flags.B2 === "B2_LEFT_OPEN") {
          return {
            tone: "bad",
            title: "BRANCH B2 IMPACT — UNEXPECTED MIRROR WRITE",
            text: "Because staging remained publicly reachable on VLAN 10 yesterday, file metadata shows enroll_patch_v2.4.sql on the local mirror was modified at 02:14 AM."
          };
        }
        if (state.flags.B2 === "B2_HARDENED") {
          return {
            tone: "good",
            title: "BRANCH B2 IMPACT — INTERNAL VLAN ISOLATED",
            text: "Internal VLAN logs show no unauthorized local writes; verify the downloaded artifact's cryptographic digest carefully before applying."
          };
        }
        return null;
      },
      getChecks: (state) => {
        const leftOpen = state.flags.B2 === "B2_LEFT_OPEN";
        const hashCompare = {
          expectedLabel: "Signed Manifest (release_v2.4.sha256.asc)",
          expected: "9f84c2b1e74a03d8c1125e4980f7c6b3a41d80e2",
          actualLabel: "Local Mirror (enroll_patch_v2.4.sql)",
          actual: "9f84c2b1e74a03d8c1125e4980f7c6b3f79c33b9"
        };
        return [
          {
            id: "D08_CHK_1",
            stepTitle: "Inspect Terminal Digest Output",
            toolLabel: "SHASUM CLI",
            summary: "Review local file byte count, header comments, and raw shasum output from the mirror host.",
            artifactIndex: 0
          },
          {
            id: "D08_CHK_2",
            stepTitle: "Run Interactive SHA-256 Character Diff",
            toolLabel: "SHA-256 DIFF",
            summary: "Compare every hex character of the local file digest against the signed vendor release manifest.",
            hashCompare,
            extraArtifact: {
              tab: "SHA-256 Diff",
              type: "HASH VERIFIER",
              badge: "BYTE-BY-BYTE",
              badgeTone: "",
              meta: [
                ["Target File", "enroll_patch_v2.4.sql (42,180 bytes)"],
                ["Manifest Source", "release_v2.4.sha256.asc (Vendor GPG Signed)"]
              ],
              body: "Inspect the full hex digest comparison below across all positions—including trailing bytes—before deciding whether to execute or quarantine the script.",
              hashCompare
            }
          },
          {
            id: "D08_CHK_3",
            stepTitle: "Audit Mirror Timestamp & Upstream Repo",
            toolLabel: "REPO AUDIT",
            summary: "Check local mirror modification metadata and availability of the primary signed vendor repository.",
            extraArtifact: {
              tab: "Mirror Audit",
              type: "REPO METADATA",
              badge: leftOpen ? "MODIFIED 02:14" : "SYNC AUDIT",
              badgeTone: "",
              meta: [
                ["Mirror File mtime", leftOpen ? "Wed 02:14:09 AM (Writer: staging-sync-svc · VLAN 10)" : "Wed 02:14:09 AM (Automated mirror pull · GPG not yet verified)"],
                ["Primary Upstream", "https://repo.enrollsoft.example/releases/v2.4 (GPG signed · Online)"]
              ],
              pre: "$ stat -c '%y %s %n' /srv/mirror/enroll_patch_v2.4.sql\n2026-08-19 02:14:09.000000000 +0800 42180 /srv/mirror/enroll_patch_v2.4.sql\n$ gpg --status-fd 1 --verify release_v2.4.sha256.asc\n[GNUPG:] GOODSIG 8C4A91E2 EnrollSoft Release Signing Key"
            }
          }
        ];
      },
      getEvidence: () => [
        {
          tab: "Terminal Digest",
          type: "SHASUM OUTPUT",
          badge: "VERIFY HEX",
          badgeTone: "",
          meta: [
            ["Artifact", "enroll_patch_v2.4.sql"],
            ["Local File Size", "42,180 bytes (Manifest Expected: 42,180 bytes)"],
            ["First 20 Lines", "-- EnrollSoft Waitlist Lock Fix v2.4 (valid SQL comments)"]
          ],
          pre: "$ cat release_v2.4.sha256.asc\n9f84c2b1e74a03d8c1125e4980f7c6b3a41d80e2  enroll_patch_v2.4.sql\n\n$ shasum -a 256 enroll_patch_v2.4.sql\n9f84c2b1e74a03d8c1125e4980f7c6b3f79c33b9  enroll_patch_v2.4.sql"
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Confirm the exact 42,180-byte size, run md5sum + a quick SQL syntax check, and deploy to clear waitlists",
          desc: "Validate file length and syntax so course waitlists recover immediately.",
          deltas: { security: -20, continuity: 4, trust: -10 },
          rating: "risky",
          outcome: "Look at the last 8 hex characters of the SHA-256 output: manifest ends in 'a41d80e2' while your file ends in 'f79c33b9'! An attacker hid an 'INSERT INTO admin_users' backdoor at line 412 and trimmed whitespace to preserve exact byte length.",
          concept: "C3 — Cryptographic Hashing & Integrity: Exact byte counts and MD5 spot-checks do NOT verify integrity. Any single-bit mismatch in a SHA-256 digest invalidates the file."
        },
        {
          id: "B",
          label: "Quarantine the local copy, download fresh from the primary signed repo, and require exact SHA-256 + GPG match",
          desc: "Reject any file whose full digest disagrees with the signed release manifest.",
          deltas: { security: 12, continuity: 4, trust: 6 },
          rating: "optimal",
          outcome: "Sharp eye! Catching the last-8-character digest mismatch ('f79c33b9' vs 'a41d80e2') stopped a whitespace-padded SQL backdoor from entering production. The verified primary copy deployed cleanly.",
          concept: "C3 — SHA-256 & Signed Manifests: Always verify the entire cryptographic hash digest and GPG signature before running production code or migrations."
        },
        {
          id: "C",
          label: "Run dos2unix to normalize line endings and proceed since the first 32 hex characters already match",
          desc: "Assume the trailing hex difference is a minor CRLF formatting artifact.",
          deltas: { security: -16, continuity: 2, trust: -8 },
          rating: "risky",
          outcome: "Because of the cryptographic Avalanche Effect, a CRLF difference would scramble the ENTIRE hash—not just the last 8 characters (this was a crafted integrity test!). Never proceed on a partial hash match.",
          concept: "C3 — Avalanche Effect & Collision Resistance: Cryptographic hashes are all-or-nothing; partial prefix agreement is never valid verification."
        }
      ]
    },

    {
      id: "D09",
      day: 3,
      dayLabel: "DAY 03 · WED",
      time: "16:50",
      chapters: ["C3"],
      towerId: "registrar",
      incidentTag: "Finance Ledger Export Request",
      title: "Overnight Finance Reconciliation Export",
      narrative: "The Finance Office needs student fee data tonight to reconcile 6,500 tuition payments. Their coordinator asks for a fast, secure way to receive student IDs, emails, balances, and portal login verification data.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D09_CHK_1",
          stepTitle: "Review Finance Ticket FIN-208",
          toolLabel: "ITSM FIN-208",
          summary: "Compare the actual bank-ledger reconciliation need against the data fields and delivery options requested.",
          artifactIndex: 0
        },
        {
          id: "D09_CHK_2",
          stepTitle: "Check IAM Vault & Crypto Policy",
          toolLabel: "CRYPTO POLICY",
          summary: "Verify password hashing rules, symmetric key-exchange requirements, and data minimization policy.",
          artifactIndex: 1
        }
      ],
      getEvidence: () => [
        {
          tab: "Finance Ticket",
          type: "INTERNAL REQUEST",
          badge: "FIN-208",
          badgeTone: "",
          meta: [
            ["From", "Finance Reconciliation <finance-team@mepwe.edu.example>"],
            ["Actual Need", "Match Student ID + Paid Fee Balance against bank ledger"],
            ["Requested Format", "CSV with IDs, emails, balances + passwords or MD5 hashes"]
          ],
          body: "We only have until midnight to reconcile bank deposits. If you can't send plaintext passwords, just put the full CSV in an AES-256 encrypted ZIP with the passphrase in the email footer, or export MD5 password hashes instead."
        },
        {
          tab: "IAM Vault Spec",
          type: "CRYPTO POLICY",
          badge: "C3 STANDARD",
          badgeTone: "",
          meta: [
            ["Password Storage", "Salted Argon2id inside IAM (never exported)"],
            ["File Protection", "AES-256 encryption at rest + separate key exchange channel"]
          ],
          body: "Data minimization rule: Exports should contain strictly the fields required for the task (Student ID and Fee Status)."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Export the full CSV inside an AES-256 encrypted ZIP and include the passphrase in the email footer",
          desc: "Use strong AES-256 encryption while ensuring Finance can unlock it tonight.",
          deltas: { security: -14, continuity: 6, trust: -4 },
          rating: "risky",
          outcome: "Even military-grade AES-256 offers zero protection if you send the decryption key in the exact same email channel as the ciphertext! Plus, Finance never needed student passwords at all.",
          concept: "C3 — Symmetric Key Distribution: Never transmit a decryption key in-band alongside the encrypted payload; exchange keys out-of-band."
        },
        {
          id: "B",
          label: "Exclude plaintext passwords but export unsalted MD5 hashes alongside Student IDs so Finance can cross-check logins",
          desc: "Use one-way cryptographic hashing so real passwords aren't readable.",
          deltas: { security: -16, continuity: 6, trust: -6 },
          rating: "risky",
          outcome: "Unsalted MD5 hashes are trivially reversed in seconds using rainbow tables and commodity GPUs—turning a reconciliation spreadsheet into a mass credential breach.",
          concept: "C3 — Salted Key-Stretching vs. Unsalted MD5: Never downgrade password representation to unsalted MD5; passwords belong exclusively in salted Argon2id/bcrypt vaults."
        },
        {
          id: "C",
          label: "Omit all passwords/hashes, export only Student ID & Fee Status encrypted with AES-256 via secure portal, and send the key out-of-band",
          desc: "Apply data minimization, AES-256 confidentiality, and out-of-band key delivery.",
          deltas: { security: 12, continuity: 2, trust: 8 },
          rating: "optimal",
          outcome: "Finance reconciled every bank deposit on time using only the minimal AES-256 ledger, while zero student credentials or hashes ever left IAM.",
          concept: "C3 — Data Minimization, AES-256 & Key Management: Combine strong symmetric encryption with out-of-band key exchange and strict minimization of sensitive fields."
        }
      ]
    },

    // ================= DAY 4 =================
    {
      id: "D10",
      day: 4,
      dayLabel: "DAY 04 · THU",
      time: "09:20",
      chapters: ["C4"],
      towerId: "union",
      incidentTag: "Leaked RSA Key & CSV",
      title: "Publicly Committed Signing Key & Unsigned Grant CSV",
      narrative: "A secret-scanner reports that Mepwe's RSA-2048 API signing key (mepwe-roster-sign-2025.pem) was pushed to a public GitHub repository 40 minutes ago. Moments later, an external scholarship foundation emails a bulk tuition-grant CSV whose GPG signature fails verification.",
      getCallback: (state) => {
        if (state.flags.B3 === "B3_CERT_BYPASSED") {
          return {
            tone: "bad",
            title: "BRANCH B3 IMPACT — FORGED BILLING TOKENS",
            text: "API telemetry detects forged tuition-clearance receipts hitting the billing endpoint using session material harvested during Wednesday's MITM bypass."
          };
        }
        return null;
      },
      getChecks: (state) => {
        const mitm = state.flags.B3 === "B3_CERT_BYPASSED";
        return [
          {
            id: "D10_CHK_1",
            stepTitle: "Inspect GitHub Secret-Scan Alert",
            toolLabel: "SECRET SCAN",
            summary: "Check the exposed key format, exposure window, and external repository clone events.",
            artifactIndex: 0
          },
          {
            id: "D10_CHK_2",
            stepTitle: "Verify Scholarship CSV GPG Output",
            toolLabel: "GPG CLI",
            summary: "Compare email SPF authentication against the detached GPG signature verification result.",
            artifactIndex: 1
          },
          {
            id: "D10_CHK_3",
            stepTitle: "Check PKI CRL/OCSP & Key Binding",
            toolLabel: "PKI CA CONSOLE",
            summary: "Inspect active certificate validity, revocation latency, and vault key-rotation time.",
            extraArtifact: {
              tab: "PKI Status",
              type: "CA / OCSP",
              badge: mitm ? "TOKEN ANOMALY" : "KEY ACTIVE",
              badgeTone: "",
              meta: [
                ["Key Serial", "0x4A91:E208:7C11 (mepwe-roster-sign-2025.pem · RSA-2048)"],
                ["Current Status", "ACTIVE · Valid until 2027-01-01 · OCSP Responder Online"],
                ["Revocation / Rotation", "CRL/OCSP Revocation: <2 min · Vault Key Rotation: ~8 min"]
              ],
              pre: mitm
                ? "$ pki-ctl status --serial 0x4A91E2087C11\nSTATE=VALID  OCSP=GOOD  API_BINDINGS=3\nWARN: Elevated /api/receipts/verify replay volume observed from external clients."
                : "$ pki-ctl status --serial 0x4A91E2087C11\nSTATE=VALID  OCSP=GOOD  API_BINDINGS=3\nVAULT_STANDBY_KEY=mepwe-roster-sign-2026 (ready for cutover)"
            }
          }
        ];
      },
      getEvidence: () => [
        {
          tab: "Git Secret Scan",
          type: "KEY EXPOSURE",
          badge: "COMMIT 8B4E91C",
          badgeTone: "",
          meta: [
            ["Key File", "mepwe-roster-sign-2025.pem (RSA-2048 Private Key)"],
            ["Public Duration", "40 minutes on public GitHub before alert triggered"],
            ["Developer Note", "Dev offers to run git filter-repo + force-push to erase commit"]
          ],
          pre: "MATCH: -----BEGIN RSA PRIVATE KEY-----\nPublic repo clone events recorded: 6 automated external IPs in first 2 minutes."
        },
        {
          tab: "GPG Output",
          type: "SIGNATURE CHECK",
          badge: "GRANT BATCH",
          badgeTone: "",
          meta: [
            ["Sender Email", "grants@alumnifoundation.example (SPF: PASS)"],
            ["Attachment", "foundation_grants_2026.csv + foundation_grants_2026.csv.sig"]
          ],
          pre: "$ gpg --verify foundation_grants_2026.csv.sig foundation_grants_2026.csv\ngpg: Signature made Thu 08:50 AM\ngpg: BAD signature from 'Mepwe Alumni Foundation <grants@alumnifoundation.example>'"
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Scrub commit history with git filter-repo + force-push, make the repo private, and accept the grant CSV since SPF passed",
          desc: "Remove the exposed file cleanly without breaking active API key bindings.",
          deltas: { security: -18, continuity: 6, trust: -8 },
          rating: "risky",
          outcome: "Look at the clone count: 6 automated bots already cloned the private key within 2 minutes! Erasing Git history never revokes a scraped key—and SPF passing on an email does NOT override a BAD GPG signature on a modified financial CSV.",
          concept: "C4 — Compromise Recovery & Digital Signatures: Once a private key is public, treat it as permanently compromised. Digital signatures prove file integrity and non-repudiation independently of email SPF."
        },
        {
          id: "B",
          label: "Revoke the exposed key/cert immediately via CRL/OCSP, rotate to a vault-stored key pair, and hold the CSV until re-signed cleanly",
          desc: "Invalidate the compromised key everywhere and enforce cryptographic non-repudiation.",
          deltas: { security: 14, continuity: -2, trust: 8 },
          rating: "optimal",
          outcome: "Immediate CRL/OCSP revocation rendered the scraped key useless across all APIs. Holding the BAD-signature CSV caught an accidental truncation by the foundation, who re-signed a clean batch 20 minutes later.",
          concept: "C4 — CRL/OCSP Revocation, Key Rotation & Non-Repudiation: Revoke and rotate leaked private keys immediately, and never import financial batches failing digital signature verification."
        },
        {
          id: "C",
          label: "Schedule key rotation for Friday night's maintenance window and verify the grant CSV manually by checking row totals",
          desc: "Avoid mid-day API downtime while spot-checking the scholarship amounts.",
          deltas: { security: -12, continuity: 4, trust: -6 },
          rating: "risky",
          outcome: "Leaving a scraped RSA private key valid for 36 hours lets attackers mint valid forged clearances, and manual row-total checks fail to detect swapped recipient student IDs.",
          concept: "C4 — Timely Revocation & Integrity: Delayed rotation leaves an open signing backdoor; manual totals cannot replace cryptographic signature verification."
        }
      ]
    },

    {
      id: "D11",
      day: 4,
      dayLabel: "DAY 04 · THU",
      time: "13:15",
      chapters: ["C5"],
      branchId: "B4",
      towerId: "cashier",
      incidentTag: "Cashier EDR Process Alert",
      title: "Cashier Terminal EDR Process-Tree Alert",
      narrative: "Your EDR console raises a High-Severity behavioral alert on WKSTN-CASHIER-04 two minutes after a clerk opened 'Tuition_Refund_Urgent.docm' and clicked 'Enable Content'. The cashier line has 25 students waiting.",
      getCallback: (state) => {
        if (state.flags.B1 === "B1_COMPROMISED" || state.flags.B2 === "B2_LEFT_OPEN") {
          return {
            tone: "bad",
            title: "BRANCH B1/B2 IMPACT — INTERNAL TARGETING",
            text: "Telemetry shows the script already referencing internal server name SRV-REGISTRAR-01 over SMB port 445."
          };
        }
        return {
          tone: "good",
          title: "CONTAINMENT WINDOW",
          text: "Earlier perimeter defenses kept internal server maps hidden; the dropper is still probing the local Cashier subnet."
        };
      },
      getChecks: (state) => {
        const targeted = state.flags.B1 === "B1_COMPROMISED" || state.flags.B2 === "B2_LEFT_OPEN";
        return [
          {
            id: "D11_CHK_1",
            stepTitle: "Trace EDR Process Tree & Child Commands",
            toolLabel: "EDR CONSOLE",
            summary: "Inspect the Word macro spawn chain, encoded PowerShell flags, shadow-copy deletion, and persistence task.",
            artifactIndex: 0
          },
          {
            id: "D11_CHK_2",
            stepTitle: "Check NIST 800-61 Volatility & Spare Desk",
            toolLabel: "IR PLAYBOOK",
            summary: "Review volatile RAM evidence requirements and availability of the backup cashier terminal.",
            artifactIndex: 1
          },
          {
            id: "D11_CHK_3",
            stepTitle: "Inspect Live Sockets & Persistence Entry",
            toolLabel: "NETSTAT / SMB",
            summary: "Query active outbound connections, mapped SMB handles, and scheduled task triggers on WKSTN-CASHIER-04.",
            extraArtifact: {
              tab: "Live Sockets",
              type: "HOST TELEMETRY",
              badge: targeted ? "SMB 445 ACTIVE" : "C2 BEACON",
              badgeTone: "",
              meta: [
                ["Active C2 Socket", "PID 4188 (powershell.exe) -> cdn-sync-telemetry.example:443 [ESTABLISHED]"],
                ["Persistence Task", "\\WinUpdateSync (Trigger: At system logon · Survives reboot)"],
                ["EDR Isolate Capability", "Severs all non-EDR NIC traffic in <2s while keeping RAM powered"]
              ],
              pre: targeted
                ? "TCP  10.20.4.14:51822 -> 198.51.100.91:443    ESTABLISHED  [powershell.exe]\nTCP  10.20.4.14:51829 -> SRV-REGISTRAR-01:445 SYN_SENT     [net.exe]\nTASK \\WinUpdateSync      STATUS=READY         TRIGGER=ONLOGON"
                : "TCP  10.20.4.14:51822 -> 198.51.100.91:443    ESTABLISHED  [powershell.exe]\nTCP  10.20.4.14:51829 -> 10.20.4.255:445      PROBE        [net.exe]\nTASK \\WinUpdateSync      STATUS=READY         TRIGGER=ONLOGON"
            }
          }
        ];
      },
      getEvidence: (state) => {
        const lateral = (state.flags.B1 === "B1_COMPROMISED" || state.flags.B2 === "B2_LEFT_OPEN")
          ? "\n  └─ net.exe use \\\\SRV-REGISTRAR-01\\EnrollShares (TCP/445)"
          : "\n  └─ net.exe view /domain (local subnet enumeration)";
        return [
          {
            tab: "EDR Process Tree",
            type: "TELEMETRY",
            badge: "WKSTN-CASHIER-04",
            badgeTone: "",
            meta: [
              ["Endpoint", "WKSTN-CASHIER-04 (VLAN 20 · Mapped to Registrar Share)"],
              ["Parent File", "Tuition_Refund_Urgent.docm (Office Macro Enabled)"]
            ],
            pre: `WINWORD.EXE (PID 4120)\n └─ cmd.exe /c powershell.exe -NoP -W Hidden -Enc JABjAGwAaQBlAG4AdAA...\n     ├─ vssadmin.exe delete shadows /all /quiet\n     ├─ schtasks.exe /create /tn "WinUpdateSync" /tr ... /sc onlogon\n     ├─ TCP/443 -> cdn-sync-telemetry.example${lateral}`
          },
          {
            tab: "Desk Status",
            type: "IR PLAYBOOK",
            badge: "NIST 800-61",
            badgeTone: "",
            meta: [
              ["Spare Terminal", "WKSTN-CASHIER-BACKUP available at counter (5-min swap)"],
              ["Forensic Note", "Volatile RAM holds decrypted PowerShell payload & C2 keys"]
            ],
            body: "Observe both the vssadmin call and the schtasks /create persistence entry before choosing your containment action."
          }
        ];
      },
      getChoices: () => [
        {
          id: "A",
          label: "Hard-power-off WKSTN-CASHIER-04 immediately and reboot into Safe Mode to run an offline antivirus scan",
          desc: "Cut execution instantly by pulling power and cleaning the disk.",
          deltas: { security: -14, continuity: 4, trust: -6 },
          setFlag: { branch: "B4", value: "B4_REBOOTED_SPREAD" },
          rating: "risky",
          outcome: "Look at the process tree: 'schtasks.exe /create ... /sc onlogon' already installed logon persistence, and pulling power wiped volatile RAM needed to extract the C2 payload! When the terminal re-entered production, persistence resumed encrypting mapped Registrar shares.",
          branchImpact: "BRANCH B4 → PERSISTENCE SPREAD: Secondary endpoints beacon in D12 and Registrar shares lock on Friday (D13).",
          concept: "C5 — Order of Volatility & Persistence: Powering off destroys volatile RAM evidence while scheduled-task persistence survives reboot. Network-isolate first with power ON."
        },
        {
          id: "B",
          label: "Trigger EDR network isolation (keep power ON for RAM capture), block IOCs campus-wide, and swap to the spare terminal",
          desc: "Sever network spread instantly without destroying volatile memory evidence.",
          deltas: { security: 14, continuity: -2, trust: 6 },
          setFlag: { branch: "B4", value: "B4_ISOLATED_CLEAN" },
          rating: "optimal",
          outcome: "EDR network isolation cut SMB and C2 traffic in 2 seconds before SRV-REGISTRAR-01 was touched, preserved the decrypted PowerShell payload in RAM, and kept payments flowing on the clean spare terminal.",
          branchImpact: "BRANCH B4 → ISOLATED CLEAN: Prevents campus-wide ransomware encryption on Day 4 (D12) and Day 5 (D13).",
          concept: "C5 — EDR Containment & Ransomware Chains: Word -> hidden PowerShell -> 'vssadmin delete shadows' + 'schtasks' is a textbook ransomware chain. Network isolation with power ON is best practice."
        },
        {
          id: "C",
          label: "Remotely terminate only the powershell.exe PID so the cashier can finish the rush, then re-image at 17:00",
          desc: "Stop the active script while avoiding any interruption to the 25-student queue.",
          deltas: { security: -26, continuity: 6, trust: -14 },
          setFlag: { branch: "B4", value: "B4_IGNORED_LIVE" },
          rating: "risky",
          outcome: "Killing a single PID leaves the scheduled persistence task and spawned child processes active on the live VLAN—allowing ransomware to silently encrypt mapped Cashier & Registrar folders before 17:00!",
          branchImpact: "BRANCH B4 → DROPPER ACTIVE: Escalates directly into a Friday Ransomware Lockout (D13) and threatens Ending D (Enrollment Lockdown).",
          concept: "C5 — Incomplete Containment: Terminating one process without isolating the host fails against multi-stage malware with persistence."
        }
      ]
    },

    {
      id: "D12",
      day: 4,
      dayLabel: "DAY 04 · THU",
      time: "16:10",
      chapters: ["C5", "C1"],
      towerId: "cashier",
      incidentTag: "Unpatched Advising PDF RCE",
      title: "Unpatched Advising Fleet & Critical PDF RCE",
      narrative: "A rapid vulnerability audit reveals 18 of 24 Registrar and Advising workstations are running an unpatched PDF reader affected by CVE-2026-1142 (CVSS 9.8 RCE) and allow Office macros with a user prompt. 120 walk-in students are queued.",
      getCallback: (state) => {
        if (state.flags.B4 === "B4_REBOOTED_SPREAD" || state.flags.B4 === "B4_IGNORED_LIVE") {
          return {
            tone: "bad",
            title: "BRANCH B4 IMPACT — SECONDARY BEACONS",
            text: "EDR reports 2 of the 18 Advising terminals have already initiated outbound HTTPS beacons to cdn-sync-telemetry.example."
          };
        }
        return null;
      },
      getChecks: (state) => {
        const spreading = state.flags.B4 === "B4_REBOOTED_SPREAD" || state.flags.B4 === "B4_IGNORED_LIVE";
        return [
          {
            id: "D12_CHK_1",
            stepTitle: "Inspect Endpoint Vuln & GPO Audit",
            toolLabel: "VULN SCANNER",
            summary: "Review affected host count, CVSS 9.8 severity, macro GPO posture, and perimeter IPS coverage limits.",
            artifactIndex: 0
          },
          {
            id: "D12_CHK_2",
            stepTitle: "Compare Rollout Capacity & Queue Impact",
            toolLabel: "OPS DISPATCH",
            summary: "Check live walk-in queue impact under simultaneous fleet reboot versus 2-wave staggered patching.",
            extraArtifact: {
              tab: "Rollout Plan",
              type: "FLEET OPERATIONS",
              badge: spreading ? "2 BEACONING" : "120 IN QUEUE",
              badgeTone: "",
              meta: [
                ["Simultaneous Reboot", "0 desks active for 20 min (terminates in-progress advising forms)"],
                ["2-Wave Staggered Rollout", "9+ desks stay live continuously · all 18 patched + GPO hardened in 45 min"],
                ["Active Beacons", spreading ? "ADV-07 & ADV-12 require immediate EDR isolation ahead of patch waves" : "0 active C2 beacons detected on Advising VLAN"]
              ],
              body: "GPO Office Macro Block and Application Allowlisting policies are staged and ready to deploy alongside the PDF reader update."
            }
          }
        ];
      },
      getEvidence: (state) => [
        {
          tab: "Vuln Audit",
          type: "ENDPOINT SCAN",
          badge: (state.flags.B4 === "B4_REBOOTED_SPREAD" || state.flags.B4 === "B4_IGNORED_LIVE") ? "2 BEACONING" : "18/24 EXPOSED",
          badgeTone: "",
          meta: [
            ["CVE", "CVE-2026-1142 (PDF Reader Remote Code Execution · CVSS 9.8)"],
            ["Current GPO", "Office Macros: Enable with notification · No Script Allowlisting"],
            ["Patch Time", "20 min per host · Staggered 2-wave rollout keeps 9+ desks active"]
          ],
          body: "Perimeter firewall IPS has a generic HTTP signature for CVE-2026-1142, but cannot inspect encrypted HTTPS downloads, password-protected ZIPs, or local USB/email PDF attachments."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Force an immediate simultaneous reboot and patch across all 18 workstations right now to close the CVE fastest",
          desc: "Prioritize minimum exposure window over active walk-in sessions.",
          deltas: { security: 6, continuity: -18, trust: -14 },
          rating: "mixed",
          outcome: "Patching finished 20 minutes sooner, but kicking 120 students off mid-entry advising forms without notice caused lobby chaos and tanked Enrollment Continuity and Trust.",
          concept: "C1/C5 — Operational Availability in Patch Management: Staggered waves eliminate critical exposure without causing an unnecessary full service outage."
        },
        {
          id: "B",
          label: "Roll out emergency patches in 2 staggered waves (50% desks live), block Office macros via GPO, and enable Application Allowlisting",
          desc: "Harden the entire fleet within 45 minutes while keeping student advising moving.",
          deltas: { security: 12, continuity: 2, trust: 8 },
          rating: "optimal",
          outcome: "All 18 endpoints were patched and hardened in 45 minutes while half the advising desks stayed live—neutralizing both the PDF RCE and Office macro vectors smoothly.",
          concept: "C5/C1 — Staggered Patching & Endpoint Hardening: Combining rolling patch waves, GPO macro blocks, and Application Allowlisting balances Security with Availability."
        },
        {
          id: "C",
          label: "Rely on the perimeter firewall's IPS signature for CVE-2026-1142 and schedule endpoint patching for semester break",
          desc: "Use compensating network controls to avoid touching endpoints mid-enrollment.",
          deltas: { security: -16, continuity: 6, trust: -8 },
          rating: "risky",
          outcome: "Look at the audit note: perimeter IPS cannot inspect encrypted HTTPS downloads or email attachments, and does nothing to block Office macros! Leaving a CVSS 9.8 RCE unpatched is unacceptable.",
          concept: "C5 — Compensating Control Limits: Network IPS never replaces timely endpoint patching and macro hardening for critical client-side RCEs."
        }
      ]
    },

    // ================= DAY 5 =================
    {
      id: "D13",
      day: 5,
      dayLabel: "DAY 05 · FRI",
      time: "08:30",
      chapters: ["C3", "C5"],
      towerId: "vault",
      incidentTag: "Backup Recovery Crisis",
      title: "Final-Day Recovery & Backup Integrity Decision",
      narrative: "Four hours remain before Friday's final enrollment cutoff—and Mepwe faces its defining recovery decision before locking rosters.",
      getCallback: (state) => {
        if (state.flags.B4 === "B4_IGNORED_LIVE" || state.flags.B4 === "B4_REBOOTED_SPREAD") {
          return {
            tone: "bad",
            title: "BRANCH B4 CRISIS — REGISTRAR SHARES ENCRYPTED",
            text: "Uncontained Thursday malware encrypted shared Registrar enrollment folders overnight. Terminals display a 3 BTC ransom demand with a 3-hour timer."
          };
        }
        return {
          tone: "warn",
          title: "BRANCH B4 OUTCOME — SYNC CORRUPTION & CREDENTIAL STUFFING",
          text: "Because Thursday's dropper was isolated cleanly, NO ransomware encrypted your servers! However, a coordinated credential-stuffing wave and a corrupted nightly sync table threaten the noon cutoff."
        };
      },
      getChecks: (state) => {
        const isRansom = state.flags.B4 === "B4_IGNORED_LIVE" || state.flags.B4 === "B4_REBOOTED_SPREAD";
        const hashCompare = {
          expectedLabel: "Signed Vault Manifest (thu2300.sha256.sig)",
          expected: "4b7e91a0c3d582f16e09a4b7c2d81f53a6e09c12",
          actualLabel: "Air-Gapped Snapshot (mepwe_enroll_thu2300.enc)",
          actual: "4b7e91a0c3d582f16e09a4b7c2d81f53a6e09c12"
        };
        return [
          {
            id: "D13_CHK_1",
            stepTitle: "Compare Backup Sources & RTO",
            toolLabel: "BACKUP VAULT",
            summary: "Compare network isolation, encryption, hash manifest availability, and RTO across both recovery sources.",
            artifactIndex: 0
          },
          {
            id: "D13_CHK_2",
            stepTitle: "Verify Offline Vault SHA-256 Digest",
            toolLabel: "SHA-256 DIFF",
            summary: "Validate the cryptographic hash of the air-gapped Thursday 23:00 backup against its signed manifest.",
            hashCompare,
            extraArtifact: {
              tab: "Vault Digest",
              type: "HASH VERIFIER",
              badge: "AES-256 · AIR-GAP",
              badgeTone: "",
              meta: [
                ["Local SMB (\\\\NAS-01\\nightly_bak)", "Same SMB VLAN · Modified 03:18 AM · No SHA-256 manifest"],
                ["Offline Vault (mepwe_enroll_thu2300.enc)", "Air-gapped media · AES-256-GCM · Signed manifest present"]
              ],
              body: "Compare the air-gapped vault snapshot digest against Thursday night's signed manifest below before authorizing restoration.",
              hashCompare
            }
          },
          {
            id: "D13_CHK_3",
            stepTitle: "Check Cutoff Clock & Threat Telemetry",
            toolLabel: "SOC TIMELINE",
            summary: "Compare remaining time before the 12:00 cutoff against restoration windows and active threat indicators.",
            extraArtifact: {
              tab: "Cutoff Clock",
              type: "IR TIMELINE",
              badge: isRansom ? "3.5 HRS LEFT" : "STUFFING WAVE",
              badgeTone: "",
              meta: [
                ["Cutoff Window", "08:30 -> 12:00 (210 minutes remaining before roster lock)"],
                ["Offline Restore Time", "35 minutes onto hardened hosts (finishes ~09:05)"],
                ["Threat Context", isRansom ? "3 BTC ransom demand · CISA notes decryptors often corrupt DBs & leave persistence" : "Automated login spikes hitting /login · Rate-limiting + MFA drops bot traffic in ~5 min"]
              ],
              pre: isRansom
                ? "T-210m  Cutoff deadline: 12:00 PM\nT-35m   Clean offline restore ETA: 09:05 AM\nADVISORY: Paying ransom provides no integrity guarantee and leaves backdoors intact."
                : "T-210m  Cutoff deadline: 12:00 PM\nT-35m   Clean offline restore ETA: 09:05 AM\nAUTH_SPIKE: 4,200 req/min credential-stuffing wave from botnet ASN."
            }
          }
        ];
      },
      getEvidence: (state) => {
        const isRansom = state.flags.B4 === "B4_IGNORED_LIVE" || state.flags.B4 === "B4_REBOOTED_SPREAD";
        return [
          {
            tab: "Recovery Options",
            type: "BACKUP VAULT",
            badge: "RTO COMPARISON",
            badgeTone: "",
            meta: [
              ["Source 1: Local SMB", "\\\\NAS-01\\nightly_bak (RTO: 10 min · Same SMB subnet · No hash manifest)"],
              ["Source 2: Offline Vault", "mepwe_enroll_thu2300.enc (RTO: 35 min · AES-256 · Air-gapped · SHA-256 verified)"]
            ],
            body: isRansom
              ? "External negotiator claims the 3 BTC decryptor could unlock files in ~45 minutes, though CISA guidance notes decryptors frequently corrupt databases and leave persistence intact."
              : "Rate-limiting + strict MFA halts the credential-stuffing wave within 5 minutes; restoring the verified offline snapshot takes 35 minutes."
          }
        ];
      },
      getChoices: (state) => {
        const isRansom = state.flags.B4 === "B4_IGNORED_LIVE" || state.flags.B4 === "B4_REBOOTED_SPREAD";
        return [
          {
            id: "A",
            label: "Restore immediately from the local SMB snapshot (10-min RTO) to guarantee zero missed noon deadlines",
            desc: "Prioritize the fastest possible recovery time objective.",
            deltas: { security: -14, continuity: 6, trust: -8 },
            rating: "risky",
            outcome: "The local SMB backup sat on the same network segment with no SHA-256 integrity manifest—restoring it silently re-introduced corrupted tables and malware persistence straight back into production!",
            concept: "C3/C5 — Backup Integrity & Isolation: Online SMB backups without cryptographic hash verification are prime targets for corruption and re-infection."
          },
          {
            id: "B",
            label: isRansom
              ? "Refuse the 3 BTC ransom; verify the air-gapped AES-256 backup's SHA-256 hash and restore cleanly onto hardened hosts (35-min RTO)"
              : "Verify the air-gapped AES-256 backup's SHA-256 hash, restore cleanly (35-min RTO), and enforce rate-limiting + MFA",
            desc: "Take 35 minutes to guarantee cryptographic integrity and a persistence-free recovery.",
            deltas: { security: 12, continuity: 4, trust: 10 },
            rating: "optimal",
            outcome: "The air-gapped, AES-256 encrypted backup matched Thursday's signed SHA-256 manifest and restored cleanly in 35 minutes—beating the noon cutoff with zero persistence and zero ransom paid.",
            concept: "C3/C5 — Immutable Offline Backups: Air-gapped, encrypted, hash-verified backups are the ultimate defense for Availability and Integrity."
          },
          {
            id: "C",
            label: isRansom
              ? "Engage an incident broker to pay the 3 BTC ransom for a decryptor key while keeping systems paused"
              : "Temporarily disable MFA and login rate-limiting until 12:00 so legitimate students aren't slowed by the traffic spike",
            desc: "Take an emergency shortcut to clear the noon deadline.",
            deltas: { security: -24, continuity: -10, trust: -18 },
            rating: "risky",
            outcome: isRansom
              ? "The attacker's decryptor corrupted 40% of student enrollment tables and left persistence intact—delaying recovery further while violating institutional policy."
              : "Disabling MFA and rate-limiting during an active credential-stuffing attack let bots hijack hundreds of student portals, forcing an emergency shutdown.",
            concept: "C5/C1 — Ransomware & Auth Controls: Never fund threat actors or disable core authentication/rate-limiting controls under attack."
          }
        ];
      }
    },

    {
      id: "D14",
      day: 5,
      dayLabel: "DAY 05 · FRI",
      time: "16:00",
      chapters: ["C1", "C5"],
      towerId: "registrar",
      incidentTag: "Executive Governance Review",
      title: "Executive Disclosure & Post-Incident Governance",
      narrative: "It is 16:00 Friday—one hour before Enrollment Week closes. The Mepwe Institute President convenes an executive review on how to communicate the week's security events and plan next term's budget.",
      getCallback: () => null,
      getChecks: () => [
        {
          id: "D14_CHK_1",
          stepTitle: "Review NIST 800-61 & Compliance Brief",
          toolLabel: "GRC BRIEF",
          summary: "Check Data Privacy Act reporting obligations, log retention requirements, and next-term budget ratio.",
          artifactIndex: 0
        },
        {
          id: "D14_CHK_2",
          stepTitle: "Inspect SIEM Archive & Operational Impact",
          toolLabel: "SIEM ARCHIVE",
          summary: "Verify forensic log archive readiness and compare operational impact of paper fallback versus funded controls.",
          extraArtifact: {
            tab: "Archive & Impact",
            type: "GOVERNANCE METRICS",
            badge: "RETENTION READY",
            badgeTone: "",
            meta: [
              ["Forensic Log Archive", "14.2 GB compressed SIEM/EDR bundle (365-day immutable retention ready)"],
              ["Manual Paper Fallback", "Estimated 3–4 day queue backlog for 6,500 enrolling students"],
              ["Control Investment", "Continuous MFA + PKI Monitor + Rolling Patching + Quarterly Drills (<4% of breach cost)"]
            ],
            body: "NIST SP 800-61 Phase 4 (Post-Incident Activity) emphasizes evidence retention, factual stakeholder disclosure, and structured Lessons Learned."
          }
        }
      ],
      getEvidence: () => [
        {
          tab: "Governance Brief",
          type: "NIST SP 800-61",
          badge: "POST-INCIDENT",
          badgeTone: "",
          meta: [
            ["Lifecycle Phase", "Post-Incident Activity (Lessons Learned & Evidence Retention)"],
            ["Regulatory Duty", "Data Privacy Act requires factual notice & preserved audit logs"]
          ],
          body: "Budget estimate: Continuous MFA, automated PKI certificate monitoring, rolling endpoint patching, and quarterly tabletop drills cost under 4% of a single major data breach."
        }
      ],
      getChoices: () => [
        {
          id: "A",
          label: "Classify the week's alerts internally as 'scheduled maintenance' and purge verbose SIEM/EDR logs after 24 hours",
          desc: "Protect institutional reputation and save log storage costs.",
          deltas: { security: -16, continuity: 4, trust: -18 },
          rating: "risky",
          outcome: "Suppressing incident facts and destroying forensic logs violates ethics, data-privacy compliance, and post-incident learning—triggering severe backlash when discrepancies surface.",
          concept: "C1 — Ethics, Compliance & Evidence Retention: Preserving forensic audit logs and communicating honestly are non-negotiable pillars of security governance."
        },
        {
          id: "B",
          label: "Suspend online enrollment for next term and revert exclusively to manual paper queues until zero-risk software exists",
          desc: "Eliminate digital attack surfaces completely through risk avoidance.",
          deltas: { security: 2, continuity: -16, trust: -12 },
          rating: "mixed",
          outcome: "Abandoning online enrollment destroys Availability and forces 6,500 Cardinals into multi-day paper lines. Zero-risk software does not exist—cybersecurity manages risk rather than paralyzing operations.",
          concept: "C1 — Risk Management vs. Risk Avoidance: Security controls exist to safely enable institutional missions, not shut them down."
        },
        {
          id: "C",
          label: "Publish a transparent factual advisory, archive forensic logs for Lessons Learned, and fund ongoing MFA, PKI & quarterly drills",
          desc: "Institutionalize accountability and continuous defense across all 5 domains.",
          deltas: { security: 10, continuity: 4, trust: 12 },
          rating: "optimal",
          outcome: "Students and faculty praised Mepwe IT's transparency and preparation. The Board approved permanent funding for MFA, PKI monitoring, endpoint hardening, and tabletop drills.",
          concept: "C1/C5 — Post-Incident Activity & Continuous Improvement: Transparent disclosure, retained evidence, and funded controls turn incidents into long-term resilience."
        }
      ]
    }
  ],

  endings: {
    A: {
      id: "A",
      tag: "ENDING A · RESILIENT DEFENSE",
      title: "Zero-Breach Enrollment",
      summary: "All 6,500 Mepwe Institute of Tekinolojia Cardinals completed enrollment safely and on schedule. Out-of-band verification, layered perimeter controls, cryptographic & PKI validation, and rapid EDR isolation neutralized every stage of the campaign with zero student PII exposed.",
      lesson: "You balanced Confidentiality, Integrity, and Availability across all five CompTIA Security+ chapters."
    },
    B: {
      id: "B",
      tag: "ENDING B · OPERATIONAL TRADE-OFF",
      title: "Contained Under Pressure",
      summary: "Mepwe Institute of Tekinolojia avoided a catastrophic data leak or total ransomware lockdown, and enrollment finished—but with notable friction, delays, or a late containment scare. Overly rigid blocks or minor missteps strained operations.",
      lesson: "Security survived, illustrating why proactive verification, staged patching, and clear communication matter alongside technical controls."
    },
    C: {
      id: "C",
      tag: "ENDING C · CONFIDENTIALITY & INTEGRITY BREACH",
      title: "Silent Compromise",
      summary: "On Friday evening it looked like enrollment had succeeded—the portal stayed online and lines moved fast. Then Monday's audit uncovered the truth: trusting a rogue MITM certificate or unmitigated privileged access allowed attackers to silently exfiltrate student PII and tamper with tuition records.",
      lesson: "Availability without Confidentiality and Integrity is a silent failure. Trusting rogue CAs or approving spoofed access creates hidden breaches."
    },
    D: {
      id: "D",
      tag: "ENDING D · CRITICAL INCIDENT SHUTDOWN",
      title: "Enrollment Lockdown",
      summary: "Uncontained endpoint malware or collapsed operational continuity escalated into a campus-wide ransomware freeze. Enrollment Week was suspended indefinitely, emergency paper fallback was declared, and Mepwe had to issue a formal breach notification.",
      lesson: "Delaying EDR host isolation, ignoring critical patches, or relying on unverified backups turns a containable alert into an institutional crisis."
    }
  }
};
