// Mepwe Institute of Tekinolojia — CompTIA Security+ (C1–C5) Interactive Glossary
// Covers every cybersecurity term appearing in evidence logs, decisions, and debriefs

window.GLOSSARY_DATA = [
  // C1: Introduction to Information Security
  {
    term: "CIA Triad",
    chapter: "C1",
    short: "Confidentiality, Integrity, and Availability — the three foundational pillars of information security.",
    example: "Keeping student records private (C), preventing tampered grades/patches (I), and keeping enrollment online (A)."
  },
  {
    term: "Principle of Least Privilege",
    chapter: "C1",
    short: "Granting a user or system only the minimum permissions needed for the minimum time required to complete a task.",
    example: "Giving Carla 2-hour access strictly to /api/scholarship-import (D02) instead of permanent full Database Admin."
  },
  {
    term: "Non-Repudiation & Accountability",
    chapter: "C1",
    short: "Assurance that an action or message can be traced unambiguously to a specific individual, who cannot deny performing it.",
    example: "Shared helpdesk accounts break accountability (D03); GPG digital signatures prove who sent a grant file (D10)."
  },
  {
    term: "Risk Management vs. Risk Avoidance",
    chapter: "C1",
    short: "Managing risk uses layered controls to enable operations safely; risk avoidance shuts down the activity completely.",
    example: "Canceling online enrollment permanently to eliminate cyber risk destroys Availability (D14)."
  },
  {
    term: "Change Management / Change Freeze",
    chapter: "C1",
    short: "Structured approval and tracking of system changes to prevent accidental outages or unauthorized modifications.",
    example: "An emergency ticket approved by leadership (#INC-4012) still follows documented exception paths (D02)."
  },
  {
    term: "NIST SP 800-61 (Incident Response Lifecycle)",
    chapter: "C1",
    short: "Standard framework with 4 phases: Preparation, Detection & Analysis, Containment/Eradication/Recovery, and Post-Incident Activity.",
    example: "Archiving logs and conducting Lessons Learned at the end of Enrollment Week (D14)."
  },

  // C2: Pervasive Attack Surfaces and Controls
  {
    term: "Spear-Phishing",
    chapter: "C2",
    short: "Targeted phishing tailored to a specific organization, role, or timely event using realistic names and pretexts.",
    example: "An email impersonating Dean Morales right before Enrollment Week launch (D01)."
  },
  {
    term: "Pretexting",
    chapter: "C2",
    short: "Social engineering that fabricates an urgent, authoritative scenario to pressure victims into bypassing policy.",
    example: "Claiming a visiting accreditation reviewer needs immediate Registrar access while the Dean is 'in a meeting' (D01)."
  },
  {
    term: "Lookalike Domain (Typosquatting)",
    chapter: "C2",
    short: "A deceptive domain registered to closely mimic a legitimate organization's real domain name.",
    example: "mepwe-edu.example (hyphen) instead of official mepwe.edu.example (dot) in D01, or enrollsoft-updates.example in D06."
  },
  {
    term: "SPF (Sender Policy Framework)",
    chapter: "C2",
    short: "A DNS record listing which mail server IPs are authorized to send email for a domain. 'softfail' or 'fail' signals spoofing.",
    example: "spf=softfail (sender IP 198.51.100.44) in D01 vs. spf=pass in legitimate D02."
  },
  {
    term: "DKIM (DomainKeys Identified Mail)",
    chapter: "C2",
    short: "Adds a cryptographic signature to outgoing emails so recipients can verify the domain actually sent it unaltered.",
    example: "dkim=pass (header.d=mepwe.edu.example) confirms authenticity in D02; dkim=none is a warning flag in D01."
  },
  {
    term: "DMARC",
    chapter: "C2",
    short: "Policy telling receiving mail servers what to do (none, quarantine, reject) when SPF and DKIM checks fail.",
    example: "dmarc=pass confirms aligned SPF/DKIM in D02."
  },
  {
    term: "Out-of-Band Verification",
    chapter: "C2",
    short: "Confirming a suspicious request via a separate, independently trusted channel rather than replying to the same thread.",
    example: "Calling the official campus directory extension x4102 instead of replying to the sender's Reply-To address (D01)."
  },
  {
    term: "MFA / TOTP / FIDO2",
    chapter: "C2",
    short: "Multi-Factor Authentication requires 2+ independent factors (something you know + have/are). TOTP uses 6-digit codes; FIDO2 uses phishing-resistant security keys.",
    example: "Keeping MFA active on helpdesk terminals instead of exempting campus Wi-Fi subnets (D03)."
  },
  {
    term: "Zero Trust",
    chapter: "C2",
    short: "Security model that assumes no user, device, or network subnet (even internal Wi-Fi) is inherently trustworthy—'never trust, always verify'.",
    example: "Refusing to bypass MFA for subnet 10.20.0.0/16 because it shares NAT with student lounge Wi-Fi (D03)."
  },
  {
    term: "Attack Surface",
    chapter: "C2",
    short: "The sum of all exposed ports, services, endpoints, and human/physical paths an attacker can probe or exploit.",
    example: "A forgotten staging portal left reachable on public port 8443 (D04)."
  },
  {
    term: "WAF (Web Application Firewall)",
    chapter: "C2",
    short: "Layer-7 firewall that inspects HTTP/HTTPS traffic to block web exploits like SQL injection, XSS, and credential probing.",
    example: "Placing staging behind a WAF and Staff VPN (D04)."
  },
  {
    term: "VLAN Segmentation",
    chapter: "C2",
    short: "Logically isolating network subnets (e.g., separating Staging from Production DB) to stop lateral movement if one host is breached.",
    example: "Moving staging off VLAN 10 so it no longer shares a flat subnet with PROD-DB (D04)."
  },
  {
    term: "Defense-in-Depth",
    chapter: "C2",
    short: "Layering multiple independent controls (network, identity, endpoint, policy) so a single control failure doesn't cause a breach.",
    example: "Combining NAT removal + VPN + WAF + VLAN segmentation instead of relying on a single IP block (D04)."
  },
  {
    term: "IOC (Indicator of Compromise)",
    chapter: "C2",
    short: "Forensic artifacts (malicious IPs, domains, file hashes, C2 URLs) that help detect and correlate attacks across systems.",
    example: "Logging sender IP 198.51.100.44 in D01 automatically flags the same attacker in D04 and D06."
  },
  {
    term: "SIEM (Security Information & Event Management)",
    chapter: "C2",
    short: "Centralized platform that collects, correlates, and alerts on logs from firewalls, servers, IAM, and endpoints.",
    example: "Correlating failed/successful /admin/login bursts on port 8443 in D04."
  },
  {
    term: "Baiting & BadUSB (HID Emulation)",
    chapter: "C2",
    short: "Leaving tempting physical media (like a labeled USB drive) so a victim plugs it in. BadUSB firmware emulates a keyboard (HID) to inject commands instantly, bypassing AutoRun disables.",
    example: "The '2026_SCHOLARSHIP_FINAL.xlsx' USB drive found by the lobby printer (D05)."
  },
  {
    term: "Credential Stuffing",
    chapter: "C2",
    short: "Automated login attacks testing username/password pairs leaked from other breaches against a target portal.",
    example: "Mitigated by MFA and login rate-limiting on Day 5 (D13)."
  },

  // C3: Fundamentals of Cryptography
  {
    term: "Cryptographic Hash (SHA-256)",
    chapter: "C3",
    short: "A one-way mathematical function producing a fixed-length digest (256-bit for SHA-256) used to verify file Integrity.",
    example: "Comparing shasum -a 256 output against a vendor's signed release manifest to spot a tampered SQL file (D08)."
  },
  {
    term: "Avalanche Effect",
    chapter: "C3",
    short: "Property of strong hash functions where changing even a single bit of input produces a completely different hash digest.",
    example: "Any mismatch anywhere in a SHA-256 digest means the file was altered—partial prefix matches are never valid (D08)."
  },
  {
    term: "MD5 (Deprecated Hash)",
    chapter: "C3",
    short: "An obsolete 128-bit hash algorithm broken by collision attacks and fast GPU cracking. Never use for passwords or integrity.",
    example: "Exporting unsalted MD5 password hashes exposes student credentials to rainbow-table cracking (D09)."
  },
  {
    term: "Symmetric Encryption (AES-256)",
    chapter: "C3",
    short: "Fast encryption using the same secret key to encrypt and decrypt data—ideal for protecting files at rest and backups.",
    example: "Encrypting the minimal Finance reconciliation ledger and offline enrollment backups with AES-256 (D09, D13)."
  },
  {
    term: "Key Distribution (Out-of-Band)",
    chapter: "C3",
    short: "Delivering a symmetric decryption key through a separate secure channel from the encrypted file so one compromised channel can't unlock both.",
    example: "Never putting the ZIP password inside the same email as the encrypted CSV attachment (D09)."
  },
  {
    term: "Salted Password Hashing (Argon2id / bcrypt)",
    chapter: "C3",
    short: "Adding a unique random 'salt' to each password and running a slow memory-hard function so precomputed rainbow tables and fast brute-forcing fail.",
    example: "Keeping student passwords strictly in IAM's Argon2id store and never exporting them (D09)."
  },
  {
    term: "Rainbow Table",
    chapter: "C3",
    short: "Precomputed lookup table mapping common passwords to their unsalted hash values for near-instant cracking.",
    example: "Why exporting unsalted MD5 hashes in D09 is catastrophic."
  },

  // C4: Advanced Cryptography
  {
    term: "PKI (Public Key Infrastructure)",
    chapter: "C4",
    short: "The framework of Certificate Authorities, digital certificates, keys, and policies that establishes trust in public keys online.",
    example: "Verifying that pay.mepwe.edu.example chains to a trusted CA like DigiCert rather than a rogue proxy (D07)."
  },
  {
    term: "X.509 Digital Certificate",
    chapter: "C4",
    short: "Standard certificate format binding a domain/identity (Subject CN) to a public key, signed by an Issuer (Certificate Authority).",
    example: "Inspecting Subject, Issuer, Validity dates, and Signature Algorithm in D07."
  },
  {
    term: "Certificate Authority (CA) & Self-Signed Cert",
    chapter: "C4",
    short: "A trusted third party (CA) that signs certificates after verifying domain ownership. A self-signed cert is signed by itself with no trusted root.",
    example: "'CN=MIT-FreeWiFi-Proxy' returning verify error:num=18:self-signed certificate in D07."
  },
  {
    term: "On-Path / MITM (Man-in-the-Middle) Attack",
    chapter: "C4",
    short: "An attacker secretly intercepts and potentially alters traffic between two parties (e.g., via a rogue Wi-Fi AP and fake TLS cert).",
    example: "Rogue AP 'MIT_Campus_FreeWiFi' intercepting student tuition payments in D07."
  },
  {
    term: "TLS 1.3 & HSTS",
    chapter: "C4",
    short: "TLS 1.3 encrypts web traffic with modern forward-secret ciphers. HSTS (HTTP Strict Transport Security) forces browsers to use HTTPS and refuses click-through cert bypasses.",
    example: "Enforcing TLS 1.3 and HSTS to harden pay.mepwe.edu.example against SSL stripping (D07)."
  },
  {
    term: "Digital Signature (GPG / Asymmetric)",
    chapter: "C4",
    short: "Created by signing a file's hash with a sender's private key; anyone with the public key can verify Integrity, Authenticity, and Non-Repudiation.",
    example: "Holding foundation_grants_2026.csv when gpg --verify returns BAD signature (D10)."
  },
  {
    term: "CRL & OCSP (Certificate Revocation)",
    chapter: "C4",
    short: "Mechanisms (Certificate Revocation List & Online Certificate Status Protocol) that invalidate compromised keys/certs before their expiry date.",
    example: "Revoking mepwe-roster-sign-2025.pem immediately after it leaked on public GitHub (D10)."
  },
  {
    term: "Key Rotation",
    chapter: "C4",
    short: "Replacing a compromised or aging cryptographic key pair with a newly generated pair stored in a secure secrets vault.",
    example: "Rotating the leaked signing key immediately—never assuming git force-push erased scraped copies (D10)."
  },

  // C5: Endpoint Vulnerabilities, Attacks & Defenses
  {
    term: "EDR (Endpoint Detection & Response)",
    chapter: "C5",
    short: "Endpoint security agent that monitors process trees, memory, and network behavior in real time and supports instant remote host isolation.",
    example: "Spotting WINWORD -> PowerShell -> vssadmin on WKSTN-CASHIER-04 and isolating the host in 2 seconds (D11)."
  },
  {
    term: "Living-off-the-Land (LotL)",
    chapter: "C5",
    short: "Attackers abusing built-in legitimate OS tools (PowerShell, cmd.exe, net.exe, schtasks) to blend in and evade traditional antivirus.",
    example: "Hidden encoded PowerShell and schtasks.exe used by the Cashier dropper (D11)."
  },
  {
    term: "Shadow Copy Deletion (vssadmin)",
    chapter: "C5",
    short: "Ransomware executes 'vssadmin delete shadows /all /quiet' to destroy Windows Volume Shadow Copies so victims cannot restore files locally.",
    example: "A high-confidence ransomware indicator inside the D11 EDR process tree."
  },
  {
    term: "Persistence (Scheduled Tasks)",
    chapter: "C5",
    short: "Techniques malware uses to survive reboots (e.g., schtasks /create /sc onlogon or registry Run keys).",
    example: "Why hard-rebooting WKSTN-CASHIER-04 failed to remove the infection in D11."
  },
  {
    term: "Order of Volatility",
    chapter: "C5",
    short: "Forensic rule to collect the most fragile evidence first (CPU registers & RAM before disk). Cutting power destroys volatile memory.",
    example: "Network-isolating an infected host with power ON to capture RAM before re-imaging (D11)."
  },
  {
    term: "CVE / RCE (Remote Code Execution)",
    chapter: "C5",
    short: "CVE is a unique vulnerability ID; RCE allows an attacker to execute arbitrary code remotely on a vulnerable endpoint.",
    example: "CVE-2026-1142 (CVSS 9.8 PDF Reader RCE) requiring staggered emergency patching in D12."
  },
  {
    term: "Application Allowlisting & GPO Macro Block",
    chapter: "C5",
    short: "Allowlisting permits only explicitly approved software/scripts to run; Group Policy (GPO) blocks unsigned Office macros across all domain PCs.",
    example: "Hardening the 18 Advising endpoints against future macro droppers in D12."
  },
  {
    term: "Air-Gapped Immutable Backup & RTO",
    chapter: "C5",
    short: "Offline, read-only backups disconnected from production networks so ransomware cannot encrypt them. RTO (Recovery Time Objective) is target time to restore.",
    example: "Verifying mepwe_enroll_thu2300.enc via SHA-256 and restoring cleanly in 35 minutes (D13)."
  }
];
