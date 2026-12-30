<img src="assets/icon.svg" width="64" height="64" alt="ICOA 2027 Macau Selection Roadmap">

# ICOA 2027 Macau Selection Training Roadmap

> **Knowledge-Point & Practice-Platform Driven Hub** · Bilingual (**EN** default / **繁體中文書面語**) · Includes **ICOA CLI** Hands-On Practice Guide  
> Strategy: **"Widen Your Breadth First, Eliminate Zero-Score Blind Spots, Then Deepen Strategically"**

🌐 **Live Interactive Website (GitHub Pages):** <https://jackhons.github.io/icoa-training-guide/>  
🧠 **Interactive Knowledge Mind Map:** [Web Mind Map](https://jackhons.github.io/icoa-training-guide/#mindmap) · [Mermaid Markdown](docs/mindmap.md)  
🧪 **Module Practice Question Bank (20 Drills):** <https://jackhons.github.io/icoa-training-guide/#drills>  
📘 **ICOA CLI Practice Guide (5 Free Demos Deep-Dive):** [Web Guide](https://jackhons.github.io/icoa-training-guide/#cli-demos) · [English MD](docs/icoa-cli-guide.md) · [繁體中文（書面語）MD](docs/icoa-cli-guide.zh-Hant.md)  
🏛️ **Official References:** [ICOA Official Platform](https://icoa-official.org/) · [Macao Computer Society (MCS)](https://www.mcs.mo/)

---

## Highlights

- **Bilingual Switcher (Default: English / 繁體中文書面語):** One-click `EN | 中文` toggle in the header with persistent preference.
- **4-Layer Unlock Roadmap:** Covers Hard Prerequisites (CLI / Python / AI Token Discipline) → 5 Core Knowledge Domains (Tier 1 Breadth Baseline & Tier 2 Selective Depth) → 6-Point Breadth Readiness Self-Check → Pre-Selection Format Notes & Exam Iron Rules.
- **Interactive Knowledge Mind Map (`02 Mind Map`):** Built-in zero-dependency SVG mind map supporting Bilateral and Left-to-Right layouts, pan/zoom/fullscreen, Tier 1 focus preset, live search highlighting, node detail & direct platform inspector, synchronized completion checkboxes, and standalone SVG export.
- **Direct Knowledge-to-Platform Mapping:** Every topic links directly to targeted practice tracks (CryptoHack modules, picoGym, Root-Me Forensics/Cracking, pwn.college, Lakera Gandalf, Dreadnode Crucible, CyberDefenders, HTB Sherlocks, Farama Gymnasium, MuJoCo, and official CLI manuals).
- **20 Module Practice Drills (`03 Practice Drills`):** Hands-on flag/value challenges (layered decoding, single-byte XOR, textbook RSA `e=3`, PNG magic bytes repair, DNS exfiltration, static XOR reversing, Z3 keycheck, `.npy` weight auditing, 1D robot boundary trace) plus selection-style MCQs mapped 1-to-1 to all 6 modules, with instant grading, progressive hints, and verified copyable CLI/Python solver scripts.
- **5 Free Official ICOA CLI Demos Deep-Dive (`04 ICOA CLI Guide`):** Verified against `ICOA CLI v2.19.720`, providing detailed knowledge points, interactive controls, and step-by-step walkthroughs for `icoa exam demo` / `demo-retry`, `icoa ctf4ai` (`koala` 3,000-token guardrail), `icoa demo2` (10-card VLA + MuJoCo), `icoa demo3` (all 6 AIO 2026 problems `P1`–`P6`), and `icoa learn` (`LEARNDEMO01`) / `icoa sim` / `icoa eai`.
- **Local Progress Tracking & Stop-Loss Timer:** Auto-saved to `localStorage` with JSON export/import, live search & filtering, Dark/Light themes, and a 15 / 25 / 30-minute exam triage & stop-loss countdown.
- **Zero-Build Static Architecture:** Works directly on GitHub Pages or locally by opening `index.html`; all bilingual curriculum data lives in [`data/roadmap.js`](data/roadmap.js).

---

## Five Core Domains & Direct Practice Links

| Domain | Tier 1: Breadth Baseline (Must Pass) | Tier 2: Advanced Depth (Selective) |
| :--- | :--- | :--- |
| **01 Cryptography** | [CyLab Library · Cryptography](https://learn.cylabacademy.org/library) → [CryptoHack Intro](https://cryptohack.org/courses/intro/) / [General](https://cryptohack.org/challenges/general/) / [Modular](https://cryptohack.org/courses/modular/) / [RSA](https://cryptohack.org/challenges/rsa/) / [AES](https://cryptohack.org/challenges/aes/) | [Diffie-Hellman](https://cryptohack.org/challenges/diffie-hellman/) · [Elliptic Curves](https://cryptohack.org/challenges/ecc/) · [CryptoHack Challenges](https://cryptohack.org/challenges/) · [CTF Archive](https://cryptohack.org/challenges/ctf-archive/) |
| **02 Digital Forensics** | [CyLab Library · Forensics](https://learn.cylabacademy.org/library) → [Root-Me Forensics](https://www.root-me.org/en/Challenges/Forensic/) · [tshark Manual](https://www.wireshark.org/docs/man-pages/tshark.html) | [CyberDefenders Free Labs](https://cyberdefenders.org/blueteam-ctf-challenges/) → [HTB Active Sherlocks](https://app.hackthebox.com/sherlocks) · [Volatility 3](https://volatility3.readthedocs.io/en/stable/) |
| **03 Lightweight Static Reverse** | [CyLab Library · Reverse](https://learn.cylabacademy.org/library) → [pwn.college Reverse Lab](https://pwn.college/program-security/reverse-engineering) | [Root-Me Cracking](https://www.root-me.org/en/Challenges/Cracking/) → [crackmes.one Search](https://crackmes.one/search) · [Z3 Solver API](https://z3prover.github.io/api/html/index.html) |
| **04 CTF4AI (AI Security)** | ICOA `ctf4ai` → [Lakera Gandalf](https://gandalf.lakera.ai/) → [Dreadnode Crucible](https://crucible.dreadnode.io/) | [Dreadnode Crucible (Adv. ML/Poisoning)](https://crucible.dreadnode.io/) · [HackAPrompt](https://www.hackaprompt.com/) · [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) · [MITRE ATLAS](https://atlas.mitre.org/) |
| **05 CTF4EAI (Embodied AI Security)** | ICOA `demo2` / `sim` / `eai` → [Farama Gymnasium Classic Control](https://gymnasium.farama.org/environments/classic_control/) | [Gymnasium MuJoCo Envs](https://gymnasium.farama.org/environments/mujoco/) · [MuJoCo](https://mujoco.org/) · [PyBullet](https://pybullet.org/) |

---

## ICOA CLI Quickstart

```bash
icoa doctor          # 1. Read-only environment, Python, and network check
icoa entry auto      # 2. Pick lowest-latency server route
icoa setup           # 3. Inspect setup ladder (mujoco / aienv / env)
icoa exam demo       # 4. Free selection exam simulator (then: icoa exam demo-retry)
icoa ctf4ai          # 5. Free built-in Prompt Injection demo
icoa demo2           # 6. 8-minute Embodied AI + live MuJoCo sim demo
icoa ref             # 7. Browse 38 zero-token built-in tool references
```

Full step-by-step practice curriculum & daily CLI mini-drills:
- English: **[docs/icoa-cli-guide.md](docs/icoa-cli-guide.md)**
- 繁體中文（書面語）：**[docs/icoa-cli-guide.zh-Hant.md](docs/icoa-cli-guide.zh-Hant.md)**

---

## Repository Layout

```text
.
├── index.html                    # Main bilingual interactive website (default: EN)
├── assets/
│   └── icon.svg                  # Site favicon & repository mark
├── css/
│   └── style.css                 # Dark / light dual-theme responsive styles
├── data/
│   ├── roadmap.js                # Bilingual single source of truth (EN / 繁體中文書面語)
│   └── practice.js               # 20 module practice drills & 5 official CLI demo deep-dives
├── js/
│   ├── mindmap.js                # Interactive SVG mind map engine (pan, zoom, inspector, SVG export)
│   └── app.js                    # i18n switcher, filters, localStorage, copy & timer logic
├── docs/
│   ├── mindmap.md                # Bilingual Mermaid knowledge mind map for direct GitHub viewing
│   ├── icoa-cli-guide.md         # Standalone ICOA CLI Practice Guide (English)
│   └── icoa-cli-guide.zh-Hant.md # Standalone ICOA CLI Practice Guide (繁體中文書面語)
├── .github/workflows/
│   └── pages.yml                 # Automated GitHub Pages deployment workflow
└── .nojekyll                     # Direct static publishing on GitHub Pages
```

## Local Preview

Open `index.html` directly in a browser, or serve locally:

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

---

## 中文簡介（繁體中文書面語）

本倉庫為 **ICOA 2027 澳門區選拔賽**備賽導航網站與講義庫，網站預設為英文介面並提供右上角一鍵 **`EN | 中文`** 切換。整體架構以「知識點與練習平台連結」為導向，遵循「先拓寬知識廣度、消滅零分盲區，再按需拔高深度」原則，涵蓋前置硬門檻、五大核心知識廣度地圖（Tier 1 保底／Tier 2 拔高）、ICOA CLI 六步實戰練習教學、6 項廣度過關自測標準與考場止損計時工具。

> **備註：** 本專案為非官方備賽整理指南，2027 年澳門區選拔正式賽制與章程請以 [澳門電腦學會（MCS）](https://www.mcs.mo/) 與 [ICOA 官方平台](https://icoa-official.org/) 最新公佈為準。
