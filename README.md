<img src="assets/icon.svg" width="64" height="64" alt="ICOA 2027 澳門選拔備賽導航">

# ICOA 2027 澳門選拔備賽導航

> **以知識點與練習平台連結導向** · 結合 **WSL Ubuntu 官方 ICOA CLI 完整實戰教學**  
> 策略核心：**「先拓寬知識廣度、消滅零分盲區，再按需拔高深度」**

🌐 **線上互動網站（GitHub Pages）：** <https://jackhons.github.io/icoa-training-guide/>  
📘 **WSL Ubuntu ICOA CLI 完整練習講義：** [docs/wsl-icoa-cli-guide.md](docs/wsl-icoa-cli-guide.md)  
🏛️ **賽事參考：** [ICOA 官方網站](https://icoa-official.org/) · [澳門電腦學會（MCS）](https://www.mcs.mo/)

---

## 網站功能亮點

- **四層解鎖式備賽地圖：** 完整涵蓋「前置硬門檻 → 五大核心知識廣度地圖（Tier 1 保底 / Tier 2 拔高）→ 6 項廣度過關自測標準 → 考場策略與止損鐵律」。
- **知識點直連練習平台：** 每一個細分知識點都配有對應練習平台的直達連結（CryptoHack 各專題、picoGym、Root-Me、pwn.college、Lakera Gandalf、Dreadnode Crucible、CyberDefenders、HTB Sherlocks、Farama Gymnasium 等）。
- **WSL Ubuntu × ICOA CLI 六步實戰教學：** 針對已於 WSL Ubuntu 安裝 `icoa` CLI 的備賽者，提供實測驗證的 `icoa doctor`、`icoa setup` 階梯、5 個零帳號免費 Demo、tmux 雙窗格工作流、38 個零 Token `icoa ref` 速查與每日微練習。
- **本機進度追蹤與考場止損鐘：** 勾選進度自動儲存於 `localStorage`（支援 JSON 匯出／匯入），內建搜尋篩選、深／淺色主題切換與 15/25/30 分鐘考場掃題／止損倒數計時器。
- **零建置純靜態架構：** 無須 Node.js / 打包器，打開 `index.html` 或推送至 GitHub Pages 即可運行；所有知識點集中在 [`data/roadmap.js`](data/roadmap.js)，方便師生直接編輯維護。

---

## 五大核心模組與練習平台速查

| 模組 | Tier 1：廣度保底（必過） | Tier 2：拔高拉分（選攻） |
| :--- | :--- | :--- |
| **01 Cryptography** | [picoCTF (picoGym)](https://play.picoctf.org/practice) → [CryptoHack Intro](https://cryptohack.org/courses/intro/) / [General](https://cryptohack.org/challenges/general/) / [Modular](https://cryptohack.org/courses/modular/) / [RSA](https://cryptohack.org/challenges/rsa/) / [AES](https://cryptohack.org/challenges/aes/) | [Diffie-Hellman](https://cryptohack.org/challenges/diffie-hellman/) · [Elliptic Curves](https://cryptohack.org/challenges/ecc/) · [CryptoHack Courses](https://cryptohack.org/courses/) · [CTF Archive](https://cryptohack.org/challenges/ctf-archive/) |
| **02 Digital Forensics** | [picoCTF Forensics](https://play.picoctf.org/practice) → [Root-Me Forensics](https://www.root-me.org/en/Challenges/Forensic/) · [tshark 手冊](https://www.wireshark.org/docs/man-pages/tshark.html) | [CyberDefenders 免費實驗](https://cyberdefenders.org/blueteam-ctf-challenges/) → [HTB Active Sherlocks](https://app.hackthebox.com/sherlocks) · [Volatility 3](https://volatility3.readthedocs.io/en/stable/) |
| **03 Lightweight Static Reverse** | [picoCTF Reverse](https://play.picoctf.org/practice) → [pwn.college Program Security](https://pwn.college/program-security/) | [Root-Me Cracking](https://www.root-me.org/en/Challenges/Cracking/) → [crackmes.one](https://crackmes.one/) · [Z3 Solver API](https://z3prover.github.io/api/html/index.html) |
| **04 CTF4AI（AI 系統安全）** | ICOA `ctf4ai` → [Lakera Gandalf](https://gandalf.lakera.ai/) → [Dreadnode Crucible](https://crucible.dreadnode.io/) | [Dreadnode Crucible 進階題](https://crucible.dreadnode.io/) · [HackAPrompt](https://www.hackaprompt.com/) · [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) · [MITRE ATLAS](https://atlas.mitre.org/) |
| **05 CTF4EAI（具身 AI 安全）** | ICOA `demo2` / `sim` / `eai` → [Farama Gymnasium Classic Control](https://gymnasium.farama.org/environments/classic_control/) | [MuJoCo](https://mujoco.org/) · [PyBullet](https://pybullet.org/) · [Gymnasium 文件](https://gymnasium.farama.org/) |

---

## WSL Ubuntu ICOA CLI 快速開練

已在 WSL Ubuntu 安裝 ICOA CLI 的同學，直接執行：

```bash
icoa doctor          # 1. 檢查環境、Python 與伺服器狀態
icoa entry auto      # 2. 自動切換最快節點
icoa setup           # 3. 檢查缺少的實戰階梯（mujoco / aienv / env）
icoa exam demo       # 4. 免費模擬選拔考（考完跑 icoa exam demo-retry）
icoa ctf4ai          # 5. 免費 Prompt Injection 實戰 Demo
icoa demo2           # 6. 8 分鐘免費具身 AI＋MuJoCo 模擬 Demo
icoa ref             # 7. 查看 38 個零 Token 消耗工具速查表
```

完整 6 步講義與五大領域每日微練習（Mini-Drills）見 👉 **[docs/wsl-icoa-cli-guide.md](docs/wsl-icoa-cli-guide.md)**。

---

## 專案目錄結構

```text
.
├── index.html                    # 主互動網站（知識點地圖 / WSL 教學 / 平台庫 / 自測與策略）
├── assets/
│   └── icon.svg                  # 網站 Favicon 與 Repo 圖示
├── css/
│   └── style.css                 # 深／淺雙主題設計系統與響應式樣式
├── data/
│   └── roadmap.js                # 單一資料來源：知識點、連結、WSL 步驟、自測標準（可直接修改）
├── js/
│   └── app.js                    # 篩選搜尋、進度儲存、匯出匯入、指令複製與止損計時器
├── docs/
│   └── wsl-icoa-cli-guide.md     # 獨立 WSL Ubuntu × ICOA CLI 完整實戰練習講義
├── .github/workflows/
│   └── pages.yml                 # GitHub Actions 自動部署至 GitHub Pages
└── .nojekyll                     # 關閉 Jekyll，直接靜態發佈
```

## 本機預覽

可直接雙擊打開 `index.html`，或於 WSL / 本機啟動靜態伺服器：

```bash
python3 -m http.server 8000
# 瀏覽器打開 http://localhost:8000
```

> **備註：** 本倉庫為備賽整理指南，2027 年澳門區選拔正式賽制與章程請以 [澳門電腦學會（MCS）](https://www.mcs.mo/) 最新公佈為準。
