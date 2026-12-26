# ICOA 2027 Macau Selection Knowledge Mind Map

> 🌐 **Interactive Mind Map (Pan / Zoom / Click to Practice / Export SVG):**  
> <https://jackhons.github.io/icoa-training-guide/#mindmap>

---

## English Knowledge Mind Map

```mermaid
mindmap
  root((ICOA 2027 Macau Prep))
    00 Prerequisites
      P1 Pure CLI & ICOA Platform
        Official ICOA CLI Demos
        Linux Pipelines · rg awk sed jq xxd strings
      P2 Python Automation
        bytes · BigInt · regex · requests
        pycryptodome · gmpy2 · pwntools · numpy · z3
      P3 AI Token Discipline
        CLI Pre-Filter → Script → Local Verify
        Zero-Cost icoa ref & Tiered Hint Budget
    01 Cryptography
      Tier 1 Baseline
        Encoding · ASCII Hex Base64 BigInt Bytes
        XOR Properties · Single & Repeating Key
        Number Theory · GCD EGCD ModInv Fermat CRT
        RSA Weaknesses · Small e Fermat CommonMod Wiener
        Symmetric Modes · AES ECB Oracle CBC Flip CTR Reuse
      Tier 2 Advanced
        Diffie-Hellman · Small Subgroup Pohlig-Hellman MITM
        Elliptic Curves · ECC Basics & Weak Curves
        Lattices · SageMath LLL & Coppersmith
    02 Digital Forensics
      Tier 1 Baseline
        File ID & Header Repair · Magic Bytes xxd exiftool
        File Carving & Archives · binwalk foremost ZIP
        Steganography · LSB Image & Audio Spectrogram
        CLI Packet Analysis · tshark Follow Export DNS ICMP
        Logs & Git Forensics · Log Anomalies & .git Recovery
      Tier 2 Advanced
        Memory Forensics · Volatility 3
        Disk Image Analysis · fls & icat
        Incident Timeline & IOC Correlation
    03 Static Reverse
      Tier 1 Baseline
        Format ID · ELF .pyc & Light Deobfuscation
        CLI Recon · strings readelf objdump radare2
        Condition Checks & XOR Logic → Python Solver
      Tier 2 Advanced
        Z3 Solver Constraint Solving
        Basic gdb Breakpoints · No ROP or Heap
    04 CTF4AI
      Tier 1 Baseline
        Prompt Injection · Override Role-Play Encoding
        Indirect Injection · Input vs Output Filters
        Python API Automated Probing
        Core ML · Logits Confidence .npy .pkl Weights
      Tier 2 Advanced
        Adversarial ML · FGSM PGD Black-Box Search
        Data Poisoning & Model Auditing
        AI Agent Security · Tool Calling Abuse
    05 CTF4EAI
      Tier 1 Baseline
        Env Interface · State Action Reward Done
        Reproducibility · Deterministic Seed Pinning
        Headless Rollout · Grid Search & Fuzzing
      Tier 2 Advanced
        High-Efficiency Search · Bayesian Evolutionary Noise
        Minimal Counterexample Under Budget
```

---

## 繁體中文知識點思維導圖（書面語）

```mermaid
mindmap
  root((ICOA 2027 澳門選拔備賽))
    00 前置硬門檻
      P1 純終端機操作
        跑通官方 ICOA CLI 免費示範
        Linux 管道 · rg awk sed jq xxd strings
      P2 Python 自動化腳本
        bytes · 大整數 · 正則 · requests
        pycryptodome · gmpy2 · pwntools · numpy · z3
      P3 AI 配額與 Token 紀律
        CLI 預處理 → 精準提問寫腳本 → 本地驗證
        善用零消耗 icoa ref 與分級 Hint
    01 密碼學 Cryptography
      Tier 1 廣度保底
        編碼轉換 · ASCII Hex Base64 BigInt Bytes
        XOR 運算性質 · 單位元組與重複金鑰破解
        基礎數論 · GCD 擴展歐幾里得 模逆元 費馬 CRT
        RSA 經典弱點 · 小 e Fermat 共模 Wiener
        對稱加密弱點 · AES ECB CBC 翻轉 CTR 重用
      Tier 2 拔高拉分
        Diffie-Hellman · 小群組 Pohlig-Hellman 中間人
        橢圓曲線密碼 · ECC 基礎與弱曲線攻擊
        格密碼入門 · SageMath LLL 與 Coppersmith
    02 數碼取證 Forensics
      Tier 1 廣度保底
        檔案識別與修復 · Magic Bytes xxd exiftool
        檔案分離與壓縮檔 · binwalk foremost ZIP 偽加密
        基礎隱寫概念 · LSB 圖像與音訊頻譜
        純 CLI 封包分析 · tshark 串流導出 DNS ICMP
        日誌與版本檢索 · 日誌篩查與 .git 還原
      Tier 2 拔高拉分
        記憶體取證 · Volatility 3
        磁碟映像分析 · fls 與 icat
        藍隊時間線重組與 IOC 關聯
    03 基礎離線逆向 Reverse
      Tier 1 廣度保底
        格式辨識 · ELF .pyc 反編譯與混淆還原
        純 CLI 定位函數 · strings readelf objdump r2
        條件檢查與 XOR 邏輯 → Python 還原腳本
      Tier 2 拔高拉分
        Z3 Solver 自動求解多變數約束
        基礎 gdb 斷點觀察 · 無須 ROP 或 Heap
    04 AI 系統安全 CTF4AI
      Tier 1 廣度保底
        Prompt Injection · 指令覆蓋 角色包裝 編碼繞過
        間接注入與防禦識別 · 輸入過濾與輸出審核
        Python API 自動化批次探測
        基礎 ML 概念 · Logits 權重檔 .npy .pkl
      Tier 2 拔高拉分
        對抗樣本構造 · FGSM PGD 黑盒搜尋
        資料投毒與模型稽核 · 後門觸發器
        Agent 安全 · 工具呼叫越權與資料外洩
    05 具身 AI 安全 CTF4EAI
      Tier 1 廣度保底
        環境互動介面 · State Action Reward Done
        可重現性控制 · 固定隨機種子 Seed
        無 GUI 參數掃描 · 網格搜尋與擾動 Fuzzing
      Tier 2 拔高拉分
        高效率尋錯 · 貝葉斯 進化演算法 雜訊延遲
        嚴格擾動約束下尋找最小反例
```
