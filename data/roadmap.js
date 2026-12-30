/**
 * ICOA 2027 Macau Selection Training Roadmap — Bilingual Single Source of Truth
 * Default language: English ("en"), switchable to Formal Traditional Chinese ("zh" / 書面語).
 */
window.ICOA_DATA = {
  ui: {
    en: {
      pageTitle: "ICOA 2027 Macau Selection Roadmap | Knowledge Map × Practice Links × ICOA CLI",
      pageDesc:
        "Macau Computer Society (MCS) ICOA 2027 selection preparation hub: knowledge-point and practice-platform driven roadmap, covering CLI/Python/AI prerequisites, 5 core domains (Tier 1 & Tier 2), ICOA CLI hands-on practice guide, and readiness self-check.",
      skipLink: "Skip to main content",
      brandTitle: "ICOA 2027 Macau Prep",
      brandSub: "Knowledge Map × Practice Links × ICOA CLI",
      tabs: {
        roadmap: "Knowledge Map",
        mindmap: "Mind Map",
        drills: "Practice Drills",
        cli: "ICOA CLI Guide",
        platforms: "Practice Platforms",
        readiness: "Self-Check & Strategy"
      },
      miniProgressTitle: "Tier 1 Breadth Baseline Progress",
      themeToggleTitle: "Switch dark / light theme",
      repoTitle: "Open GitHub Repository",
      heroEyebrow: "Macao Computer Society (MCS) Selection Prep · ICOA CLI Native",
      heroH1Part1: "Widen Your Breadth First, Eliminate Zero-Score Blind Spots, ",
      heroH1Accent: "Then Deepen Strategically",
      heroDesc:
        "The Macau selection exam (organized by the Macao Computer Society on the official ICOA CLI platform with automated server-side grading) is a timed, multi-domain competition with limited national team seats (up to 4 secondary students per team, with a possible second team; Macau sent 8 representatives in 2026). Securing reliable Tier 1 and medium scores across every domain beats getting stuck on a single hard problem while leaving other tracks blank.",
      ctaRoadmap: "Explore 5 Core Domains →",
      ctaMindmap: "Interactive Mind Map",
      ctaDrills: "Module Practice Drills (20 Qs)",
      ctaCli: "ICOA CLI Practice Guide",
      ctaOfficial: "ICOA Official Platform ↗",
      ctaMcs: "Macao Computer Society ↗",
      dashboardTitle: "Personal Progress Dashboard",
      btnExport: "Export",
      btnImport: "Import",
      btnReset: "Reset",
      meterT1: "Tier 1 Breadth Baseline (Must Pass)",
      meterPre: "Prerequisites (CLI / Python / AI)",
      meterT2: "Tier 2 Advanced Depth (Selective)",
      meterReady: "6-Point Breadth Readiness Check",
      meterDrills: "Module Practice Drills Solved",
      statsFootnote: "Progress is saved locally in your browser (localStorage), with JSON export/import support.",

      layer1Tag: "LAYER 01 · HARD PREREQUISITES",
      layer1Title: "Common Foundation Across All Domains",
      layer1Lead: "Clear these three environment and workflow thresholds before grinding domain topics so tooling friction never stalls you during the exam.",
      layer1Cta: "Open 6-Step ICOA CLI Guide →",

      layer2Tag: "LAYER 02 · FIVE CORE KNOWLEDGE DOMAINS",
      layer2Title: "Breadth Baseline (Tier 1) → Strategic Depth (Tier 2)",
      layer2Lead: "Complete Tier 1 across all five domains first to eliminate zero-score blind spots. Every knowledge point links directly to targeted practice tracks.",
      searchRoadmapPlaceholder: "Search topics, techniques, CLI tools, or platforms (e.g., RSA, tshark, Z3, Gandalf, Seed)",
      clearSearchLabel: "Clear search",
      domainFilterAll: "All 5 Domains",
      tierFilterAll: "All Tiers",
      tierFilterT1: "Tier 1 Baseline Only",
      tierFilterT2: "Tier 2 Advanced Only",
      tierFilterTodo: "Incomplete",
      tierFilterDone: "Completed",
      emptyRoadmap: "No knowledge points match your current search or filter.",
      btnClearFilters: "Reset Filters",
      goalPrefix: "Core Goal: ",
      pathT1Label: "Tier 1 Practice Path",
      pathT2Label: "Tier 2 Advanced Path",
      tier1Heading: "★ Tier 1: Breadth Baseline (Must Pass)",
      tier2Heading: "⚡ Tier 2: Advanced Depth (Selective)",
      cheatsheetSummary: (name, n) => `Expand ${name} CLI / Python Quick Commands (${n} snippets)`,
      domainPracticeBtn: (n) => `Practice ${n} Module Questions →`,

      drills: {
        tag: "HANDS-ON DRILLS · MODULE PRACTICE QUESTION BANK",
        title: "Connect Every Module to Real Exam & CTF Questions (20 Drills)",
        lead: "Reading topic bullet points alone is not enough — test yourself with concrete MCQs and hands-on CLI/Python mini-challenges mapped 1-to-1 to every module's knowledge points.",
        scoreLabel: "Drills Solved",
        filterAll: "All Modules (20)",
        filterPrereq: "00 Prerequisites",
        filterCrypto: "01 Crypto",
        filterForensics: "02 Forensics",
        filterReverse: "03 Reverse",
        filterAi: "04 CTF4AI",
        filterEai: "05 CTF4EAI",
        statusAll: "All",
        statusUnsolved: "Unsolved",
        statusSolved: "Solved",
        kindInput: "Hands-On Flag / Value",
        kindMcq: "Selection MCQ",
        badgeSolved: "Solved ✓",
        btnCheck: "Verify Answer",
        btnShowHint: "Show Hint",
        btnHideHint: "Hide Hint",
        btnShowSol: "Solution & Solver Script",
        btnHideSol: "Hide Solution",
        feedbackCorrect: "Correct! Marked as solved.",
        feedbackWrong: "Not quite — check the hint or verify with Python/CLI and try again.",
        feedbackEmpty: "Enter an answer or select an option first.",
        solverLabel: "Verified CLI / Python Solver",
        emptyState: "No drills match your current filter."
      },

      cliDemosTag: "OFFICIAL FREE DEMOS · DETAILED KNOWLEDGE & WALKTHROUGHS",
      cliDemosTitle: "5 Free No-Account Official ICOA CLI Demos — Deep-Dive Teaching",
      cliDemosLead: "Exact syllabus, built-in commands, and step-by-step practice playbooks verified directly against ICOA CLI v2.19.720 — zero account or token needed.",
      cliDemoKpHeading: "What You Will Learn (Knowledge Points)",
      cliDemoStepsHeading: "Step-by-Step Practice Walkthrough",
      cliDemoKeysHeading: "Key Interactive Commands",
      cliDemoFollowUp: "Follow-up / Companion Command",

      cliTag: "HANDS-ON LAB · ICOA CLI PRACTICE GUIDE",
      cliTitle: "ICOA CLI End-to-End Practice Guide",
      cliMdBtn: "Read Standalone Markdown Guide ↗",
      cliBadge1: "Verified CLI",
      cliBadge1Text: "Verified against ICOA CLI v2.19.720 (Ubuntu · Python 3.12 · Node 22)",
      cliBadge2: "No Account Needed",
      cliBadge2Text: "exam demo · ctf4ai · demo2 · demo3 · ref <topic> are all free to run immediately",
      estPrefix: "Est. ",

      platTag: "PRACTICE DIRECTORY · DIRECT PLATFORM LINKS",
      platTitle: "Jump Straight to Verified Practice Platforms & Docs",
      platLead: "Curated direct links to every recommended platform, track, and official CLI tool manual, filterable by domain.",
      searchPlatPlaceholder: "Search platform or keyword (e.g., CryptoHack, Crucible, Gandalf, tshark, MuJoCo)",
      platDomainAll: "All Platforms",
      platRecPrefix: "Recommended Path: ",
      emptyPlatforms: "No platforms match your current filter.",

      layer3Tag: "LAYER 03 · BREADTH READINESS GATE",
      layer3Title: "6-Point Macau Selection Breadth Self-Check",
      layer3Lead: "Ignore how many days you studied — once all 6 criteria below are genuinely satisfied, your breadth is ready to contend for the Macau team.",
      readyStatusDone: "6/6 Ready! Strong breadth foundation for Macau selection",
      readyStatusNear: "Almost there — close out the remaining gaps",
      readyStatusWork: "Work through the Tier 1 breadth baseline systematically",

      layer4Tag: "LAYER 04 · PRE-SELECTION NOTES & EXAM DISCIPLINE",
      layer4Title: "Format Trade-Offs & Score-Maximization Rules",
      timerTag: "PRACTICE TOOL · EXAM DISCIPLINE TIMER",
      timerTitle: "Triage & 25–30 Minute Stop-Loss Countdown",
      timerDesc: "Run this timer during practice sets or icoa exam demo to build automatic switch-question discipline.",
      timerPreset15: "15m Triage Scan",
      timerPreset25: "25m Stop-Loss",
      timerPreset30: "30m Hard Switch",
      timerStart: "Start Timer",
      timerPause: "Pause",
      timerResume: "Resume",
      timerRestart: "Restart",
      timerReset: "Reset",
      timerFinishedToast: "Time is up! If no new progress was made, run icoa note and switch questions immediately.",

      copyBtn: "Copy",
      copyCmdBtn: "Copy Command",
      copiedBtn: "Copied ✓",
      toastCopied: "Command copied to clipboard",
      toastCopyFail: "Copy failed — please select and copy manually",
      toastExported: "Exported progress JSON",
      toastImported: "Imported progress successfully",
      toastImportFail: "Import failed: invalid JSON format",
      confirmReset: "Clear all locally saved checklist progress?",
      toastReset: "All progress reset",

      footerTitle: "ICOA 2027 Macau Selection Roadmap",
      footerDisclaimerBefore: "Open-source training roadmap and platform directory (unofficial guide; always refer to ",
      footerMcs: "Macao Computer Society (MCS)",
      footerAnd: " and the ",
      footerOfficial: "ICOA Official Platform",
      footerDisclaimerAfter: " for official 2027 selection rules).",
      footerLinkRepo: "GitHub Repo",
      footerLinkGuide: "ICOA CLI Guide",
      footerLinkMindmap: "Markdown Mind Map",
      footerLinkData: "Edit Data Source",

      mindmap: {
        tag: "VISUAL OVERVIEW · INTERACTIVE KNOWLEDGE MIND MAP",
        title: "ICOA 2027 Knowledge Point Mind Map",
        lead: "Drag to pan, scroll to zoom, click any branch to expand/collapse, and click any knowledge node to inspect details, toggle completion, or jump directly to its practice platform.",
        rootTitle: "ICOA 2027 Macau Prep",
        rootSub: "Breadth First → Depth",
        prereqBranch: "00 Prerequisites",
        tier1Node: "Tier 1 · Baseline",
        tier2Node: "Tier 2 · Advanced",
        layoutBilateral: "Bilateral",
        layoutTree: "Left → Right",
        presetAll: "Expand All",
        presetTier1: "Tier 1 Only",
        presetDomains: "Domains Only",
        searchPlaceholder: "Highlight node (e.g., RSA, tshark, Z3, Gandalf, Seed)...",
        btnFit: "Fit",
        btnFullscreen: "Fullscreen",
        btnExitFullscreen: "Exit Fullscreen",
        btnExportSvg: "Export SVG",
        toastExportedSvg: "Mind map SVG downloaded",
        matchesLabel: (n) => `${n} match${n === 1 ? "" : "es"}`,
        inspectorEmptyTitle: "Select a Node to Inspect",
        inspectorEmptyDesc: "Click any domain, tier, or knowledge point node on the mind map to view its objective, practice platform links, CLI commands, and completion toggle.",
        inspectorMarkDone: "Mark Completed",
        inspectorDone: "Completed ✓",
        inspectorPracticeLinks: "Direct Practice Links",
        inspectorKeywords: "Key Concepts & Tools",
        inspectorCommands: "Quick CLI / Python Commands",
        inspectorOpenList: "View in Knowledge List →",
        inspectorChildrenDone: (done, total) => `${done} / ${total} completed`,
        legendT1: "Tier 1 Baseline",
        legendT2: "Tier 2 Advanced",
        legendDone: "Completed",
        legendHint: "Drag to pan · Wheel to zoom · Click node to inspect"
      },

      domainLabels: {
        prereq: "Official / CLI",
        crypto: "Cryptography",
        forensics: "Forensics",
        reverse: "Reverse",
        ctf4ai: "CTF4AI",
        ctf4eai: "CTF4EAI"
      }
    },

    zh: {
      pageTitle: "ICOA 2027 澳門選拔備賽導航｜知識點地圖 × 練習平台 × ICOA CLI 教學",
      pageDesc:
        "澳門電腦學會（MCS）ICOA 2027 澳門區選拔賽備賽網站：以知識點與練習平台連結為導向，涵蓋 CLI／Python／AI 前置門檻、五大核心知識廣度地圖、ICOA CLI 完整實戰練習教學與廣度過關自測標準。",
      skipLink: "跳至主要內容",
      brandTitle: "ICOA 2027 澳門選拔備賽導航",
      brandSub: "知識點地圖 × 練習平台直達 × ICOA CLI",
      tabs: {
        roadmap: "知識點地圖",
        mindmap: "思維導圖",
        drills: "模組實戰例題",
        cli: "ICOA CLI 練習教學",
        platforms: "練習平台導航庫",
        readiness: "自測與考場策略"
      },
      miniProgressTitle: "Tier 1 廣度保底完成度",
      themeToggleTitle: "切換深色／淺色主題",
      repoTitle: "開啟 GitHub 倉庫",
      heroEyebrow: "澳門電腦學會（MCS）選拔備賽指南 · ICOA CLI 原生環境",
      heroH1Part1: "先拓寬知識廣度、消滅零分盲區，",
      heroH1Accent: "再按需拔高深度",
      heroDesc:
        "澳門區選拔賽由澳門電腦學會透過官方 ICOA 命令列平台舉行，採伺服器端自動評分與限時多領域計分制（每隊最多 4 名中學生，視規程或設第二隊；2026 年澳門共派出 8 名代表）。在有限時間內，每個領域均穩拿基礎與中等題分數，遠比耗盡時間鑽研單一高難度題而令其他範疇交白卷更易出線。",
      ctaRoadmap: "開始瀏覽五大核心知識點 →",
      ctaMindmap: "互動思維導圖",
      ctaDrills: "模組實戰例題（20 題）",
      ctaCli: "ICOA CLI 練習教學",
      ctaOfficial: "ICOA 官方平台 ↗",
      ctaMcs: "澳門電腦學會 ↗",
      dashboardTitle: "個人備賽進度儀表板",
      btnExport: "匯出",
      btnImport: "匯入",
      btnReset: "重設",
      meterT1: "Tier 1 廣度保底（必過）",
      meterPre: "前置硬門檻（CLI / Python / AI）",
      meterT2: "Tier 2 拔高拉分（選攻）",
      meterReady: "廣度過關 6 項自測",
      meterDrills: "模組實戰例題完成度",
      statsFootnote: "進度自動儲存於本機瀏覽器（localStorage），支援 JSON 匯出備份與跨裝置匯入。",

      layer1Tag: "LAYER 01 · 前置硬門檻",
      layer1Title: "所有領域的共通底層能力",
      layer1Lead: "在開始練習各科知識點前，務必先打通以下三項環境與工作流門檻，避免具備解題能力卻在考場受限於操作問題。",
      layer1Cta: "進入 ICOA CLI 六步練習教學 →",

      layer2Tag: "LAYER 02 · 五大核心知識廣度地圖",
      layer2Title: "選拔保底必練（Tier 1）→ 按需拔高拉分（Tier 2）",
      layer2Lead: "優先將五個領域的 Tier 1（廣度保底線）全部打通，確保任何一科皆不致交白卷；每個知識點右側均已直連對應練習平台關卡。",
      searchRoadmapPlaceholder: "搜尋知識點、攻擊手法、CLI 工具或平台（例：RSA、tshark、Z3、Gandalf、Seed）",
      clearSearchLabel: "清除搜尋",
      domainFilterAll: "全部五大領域",
      tierFilterAll: "全部層級",
      tierFilterT1: "僅看 Tier 1 保底",
      tierFilterT2: "僅看 Tier 2 拔高",
      tierFilterTodo: "未完成",
      tierFilterDone: "已完成",
      emptyRoadmap: "找不到符合條件的知識點，請嘗試清除關鍵字或切換篩選條件。",
      btnClearFilters: "重設篩選條件",
      goalPrefix: "核心目標：",
      pathT1Label: "Tier 1 推薦練習路徑",
      pathT2Label: "Tier 2 進階拔高路徑",
      tier1Heading: "★ Tier 1：廣度保底（必過）",
      tier2Heading: "⚡ Tier 2：拔高拉分（選攻）",
      cheatsheetSummary: (name, n) => `展開 ${name} 純 CLI／Python 速查指令（${n} 條）`,
      domainPracticeBtn: (n) => `練習本模組 ${n} 道實戰例題 →`,

      drills: {
        tag: "HANDS-ON DRILLS · 模組實戰例題庫",
        title: "每個模組對應實戰題目——從知識點直通解題（共 20 題）",
        lead: "單看知識點簡介未必能與實際考題對應。以下 20 道精選選擇題與動手解題關卡逐一對應六大模組核心考點，附即時判題、漸進提示與已驗證的 Python／CLI 解題腳本。",
        scoreLabel: "已解題數",
        filterAll: "全部模組（20）",
        filterPrereq: "00 前置門檻",
        filterCrypto: "01 密碼學",
        filterForensics: "02 數碼取證",
        filterReverse: "03 離線逆向",
        filterAi: "04 CTF4AI",
        filterEai: "05 CTF4EAI",
        statusAll: "全部狀態",
        statusUnsolved: "未完成",
        statusSolved: "已通過",
        kindInput: "動手解題（輸入 Flag／數值）",
        kindMcq: "選拔觀念選擇題",
        badgeSolved: "已通過 ✓",
        btnCheck: "驗證答案",
        btnShowHint: "顯示提示",
        btnHideHint: "收合提示",
        btnShowSol: "查看解析與解題腳本",
        btnHideSol: "收合解析",
        feedbackCorrect: "回答正確！已自動標記為通過。",
        feedbackWrong: "答案尚未正確，建議先展開提示或使用 Python／CLI 驗算後再試。",
        feedbackEmpty: "請先選擇選項或輸入答案。",
        solverLabel: "已驗證 CLI／Python 解題腳本",
        emptyState: "找不到符合條件的實戰題目。"
      },

      cliDemosTag: "OFFICIAL FREE DEMOS · 5 個免費官方示範深度教學",
      cliDemosTitle: "5 個免帳號免費官方 ICOA CLI Demo——詳細知識點與分步教學",
      cliDemosLead: "實測對應 ICOA CLI v2.19.720 完整整理：涵蓋每個免費 Demo 的真實題型結構、對應知識點、操作熱鍵與分步通關策略，免帳號即可開始演練。",
      cliDemoKpHeading: "涵蓋知識點與能力目標",
      cliDemoStepsHeading: "分步實戰練習教學",
      cliDemoKeysHeading: "核心互動指令速查",
      cliDemoFollowUp: "延伸／搭配指令",

      cliTag: "HANDS-ON LAB · ICOA CLI 實戰教學",
      cliTitle: "ICOA CLI 完整實戰練習教學",
      cliMdBtn: "閱讀獨立 Markdown 講義 ↗",
      cliBadge1: "已驗證環境",
      cliBadge1Text: "實測對應 ICOA CLI v2.19.720（Ubuntu · Python 3.12 · Node 22）",
      cliBadge2: "免帳號開練",
      cliBadge2Text: "exam demo · ctf4ai · demo2 · demo3 · ref <topic> 皆可免費直接運行",
      estPrefix: "預計 ",

      platTag: "PRACTICE DIRECTORY · 練習平台直達庫",
      platTitle: "按領域與層級一鍵直達實戰靶場",
      platLead: "收錄所有必練平台、具體分類深層連結與核心工具官方文件，依當日訓練重點即刻開始練習。",
      searchPlatPlaceholder: "搜尋平台名稱或關鍵字（例：CryptoHack、Crucible、Gandalf、tshark、MuJoCo）",
      platDomainAll: "全部平台",
      platRecPrefix: "推薦練法：",
      emptyPlatforms: "找不到符合條件的練習平台。",

      layer3Tag: "LAYER 03 · 廣度過關自測標準",
      layer3Title: "澳門選拔「廣度過關」6 項自測清單",
      layer3Lead: "無須拘泥於練習天數，只要逐項核對並確實達成以下 6 項標準，即代表知識廣度已具備衝擊澳門代表隊出線的實力。",
      readyStatusDone: "6/6 達標！已具備衝擊澳門選拔出線的廣度基礎",
      readyStatusNear: "接近過關，補足剩餘弱項即可達標",
      readyStatusWork: "請優先逐項打通 Tier 1 廣度保底線",

      layer4Tag: "LAYER 04 · 選拔前策略備註與考場鐵律",
      layer4Title: "賽制取捨與廣度變現作答節奏",
      timerTag: "PRACTICE TOOL · 考場紀律計時器",
      timerTitle: "模擬掃題與 25–30 分鐘止損倒數",
      timerDesc: "平日刷題或運行 icoa exam demo 時可開啟止損計時器，養成到期無突破即切換題目的習慣。",
      timerPreset15: "15 分鐘掃題",
      timerPreset25: "25 分鐘單題止損",
      timerPreset30: "30 分鐘上限切題",
      timerStart: "開始倒數",
      timerPause: "暫停",
      timerResume: "繼續倒數",
      timerRestart: "重新開始",
      timerReset: "重設",
      timerFinishedToast: "時間已到！若無實質進展，請立即以 icoa note 記錄並切換下一題。",

      copyBtn: "複製",
      copyCmdBtn: "複製指令",
      copiedBtn: "已複製 ✓",
      toastCopied: "指令已複製至剪貼簿",
      toastCopyFail: "複製失敗，請手動選取複製",
      toastExported: "已匯出備賽進度 JSON",
      toastImported: "已成功匯入備賽進度",
      toastImportFail: "匯入失敗：JSON 格式不正確",
      confirmReset: "確定要清除本機所有備賽勾選紀錄嗎？",
      toastReset: "已重設所有進度",

      footerTitle: "ICOA 2027 澳門選拔備賽導航",
      footerDisclaimerBefore: "開源備賽知識地圖與練習導航（非官方整理，實際澳門區選拔章程請以",
      footerMcs: "澳門電腦學會（MCS）",
      footerAnd: "與",
      footerOfficial: "ICOA 官方平台",
      footerDisclaimerAfter: "公佈為準）。",
      footerLinkRepo: "GitHub 倉庫",
      footerLinkGuide: "ICOA CLI 講義",
      footerLinkMindmap: "Markdown 思維導圖",
      footerLinkData: "編輯資料來源",

      mindmap: {
        tag: "VISUAL OVERVIEW · 互動知識點思維導圖",
        title: "ICOA 2027 備賽知識點思維導圖",
        lead: "可拖曳平移、滾輪縮放，點擊分支節點可展開或收合，點擊任一知識點節點即可於右側檢視說明、勾選完成進度或直達對應練習平台。",
        rootTitle: "ICOA 2027 澳門選拔",
        rootSub: "先拓廣度 → 再拔深度",
        prereqBranch: "00 前置硬門檻",
        tier1Node: "Tier 1 · 廣度保底",
        tier2Node: "Tier 2 · 拔高拉分",
        layoutBilateral: "雙向放射",
        layoutTree: "由左至右",
        presetAll: "展開全部",
        presetTier1: "僅展開 Tier 1",
        presetDomains: "收合至領域層",
        searchPlaceholder: "高亮搜尋節點（例：RSA、tshark、Z3、Gandalf、Seed）...",
        btnFit: "置中適配",
        btnFullscreen: "全螢幕",
        btnExitFullscreen: "退出全螢幕",
        btnExportSvg: "匯出 SVG",
        toastExportedSvg: "已下載思維導圖 SVG 檔案",
        matchesLabel: (n) => `符合 ${n} 項`,
        inspectorEmptyTitle: "點選節點檢視詳情",
        inspectorEmptyDesc: "點擊思維導圖上的任何領域、層級或知識點節點，即可在此查看核心目標、直達練習平台連結、常用指令並同步勾選完成狀態。",
        inspectorMarkDone: "標記為已完成",
        inspectorDone: "已完成 ✓",
        inspectorPracticeLinks: "直達練習平台",
        inspectorKeywords: "核心關鍵字與工具",
        inspectorCommands: "常用 CLI／Python 指令",
        inspectorOpenList: "前往知識點列表檢視 →",
        inspectorChildrenDone: (done, total) => `已完成 ${done} / ${total}`,
        legendT1: "Tier 1 保底必過",
        legendT2: "Tier 2 拔高選攻",
        legendDone: "已完成節點",
        legendHint: "拖曳平移 · 滾輪縮放 · 點擊節點檢視詳情與平台連結"
      },

      domainLabels: {
        prereq: "官方 / CLI",
        crypto: "密碼學",
        forensics: "數碼取證",
        reverse: "離線逆向",
        ctf4ai: "AI 系統安全",
        ctf4eai: "具身 AI 安全"
      }
    }
  },

  meta: {
    repoUrl: "https://github.com/JackHons/icoa-training-guide",
    pagesUrl: "https://jackhons.github.io/icoa-training-guide/",
    organizerUrl: "https://www.mcs.mo/",
    officialUrl: "https://icoa-official.org/",
    guideUrl: {
      en: "https://github.com/JackHons/icoa-training-guide/blob/master/docs/icoa-cli-guide.md",
      zh: "https://github.com/JackHons/icoa-training-guide/blob/master/docs/icoa-cli-guide.zh-Hant.md"
    }
  },

  /* =====================================================================
   * LAYER 01: Prerequisites
   * ===================================================================== */
  prerequisites: [
    {
      id: "pre-cli",
      code: "P1",
      title: {
        en: "Pure Terminal (CLI) & Environment Fluency",
        zh: "純終端機（CLI）操作與環境熟練度"
      },
      summary: {
        en: "Read prompts, write scripts, test solutions, consult built-in references, and submit flags without a browser or GUI.",
        zh: "於無瀏覽器、無圖形介面（GUI）的環境下，流暢完成讀題、撰寫腳本、測試驗證與提交答案。"
      },
      points: [
        {
          id: "pre-cli-1",
          text: {
            en: "Complete the official ICOA CLI free demos (exam demo / ctf4ai / demo2 / demo3)",
            zh: "跑通官方 ICOA CLI 免費示範關卡（exam demo / ctf4ai / demo2 / demo3）"
          },
          tags: ["icoa doctor", "icoa exam demo", "icoa ctf4ai", "icoa demo2"],
          links: [
            { label: { en: "ICOA Official Site", zh: "ICOA 官方網站" }, url: "https://icoa-official.org/", kind: "official" },
            { label: { en: "ICOA CLI Guide ↓", zh: "ICOA CLI 練習教學 ↓" }, url: "#icoa-cli-lab", kind: "internal" }
          ]
        },
        {
          id: "pre-cli-2",
          text: {
            en: "Master core Linux pipelines and binary/text inspection commands",
            zh: "熟練 Linux 基礎管道與文字、二進制檔案處理指令"
          },
          tags: ["grep / rg", "awk", "sed", "cut", "sort", "uniq", "jq", "xxd", "base64", "find", "file", "strings"],
          links: [
            { label: { en: "CyLab Library · General Skills", zh: "CyLab 題庫 · General Skills" }, url: "https://learn.cylabacademy.org/library", kind: "practice" },
            { label: { en: "pwn.college Linux Luminarium", zh: "pwn.college Linux 實戰道場" }, url: "https://pwn.college/linux-luminarium/", kind: "practice" }
          ]
        }
      ],
      quickCommand: "icoa doctor && icoa ref linux && icoa ref bash"
    },
    {
      id: "pre-python",
      code: "P2",
      title: {
        en: "Python Automation & Scripting",
        zh: "Python 自動化腳本能力"
      },
      summary: {
        en: "Avoid manual calculators or web tools — process raw bytes, big integers, file I/O, regex, and APIs directly in Python.",
        zh: "不依賴手動計算或網頁小工具，能迅速以 Python 處理位元組、大整數運算、檔案讀寫、正則表達式與 API 請求。"
      },
      points: [
        {
          id: "pre-py-1",
          text: {
            en: "Handle bytes / bytearray, big-integer math, file I/O, regex, and requests API scripting",
            zh: "熟練運用 bytes / bytearray、大整數運算、檔案讀寫、re 正則表達式與 requests 呼叫 API"
          },
          tags: ["bytes", "int.from_bytes", "re", "requests", "struct"],
          links: [
            { label: { en: "CryptoHack General", zh: "CryptoHack 基礎篇" }, url: "https://cryptohack.org/challenges/general/", kind: "practice" },
            { label: { en: "Built-in ref python", zh: "內置 ref python" }, url: "#icoa-cli-lab", kind: "internal" }
          ]
        },
        {
          id: "pre-py-2",
          text: {
            en: "Pre-install and practice the five core competition libraries",
            zh: "預先安裝並熟悉五大核心備賽套件"
          },
          tags: ["pycryptodome", "gmpy2", "pwntools", "numpy", "z3-solver"],
          links: [
            { label: { en: "PyCryptodome Docs", zh: "PyCryptodome 文件" }, url: "https://www.pycryptodome.org/", kind: "doc" },
            { label: { en: "Pwntools Docs", zh: "Pwntools 文件" }, url: "https://docs.pwntools.com/en/latest/", kind: "doc" },
            { label: { en: "Z3 Solver API", zh: "Z3 Solver 文件" }, url: "https://z3prover.github.io/api/html/index.html", kind: "doc" }
          ]
        }
      ],
      quickCommand: "pip install pycryptodome gmpy2 pwntools numpy z3-solver requests"
    },
    {
      id: "pre-ai",
      code: "P3",
      title: {
        en: "AI Collaboration & Token Discipline",
        zh: "AI 協作與 Token 紀律"
      },
      summary: {
        en: "All contestants share an AI quota — never paste tens of thousands of raw log lines or full disassemblies into AI.",
        zh: "所有參賽者共用同一個 AI 模型且存在配額限制，切忌將數萬行原始日誌或整份反組譯直接貼給 AI。"
      },
      points: [
        {
          id: "pre-ai-1",
          text: {
            en: "Follow the 3-step loop: CLI pre-filter to narrow scope → ask AI for a verification script → run locally to verify",
            zh: "養成固定三步習慣：CLI 預處理縮小範圍 → 精準提問請 AI 撰寫驗證腳本 → 自行執行腳本核對結果"
          },
          tags: ["CLI Pre-filter", "Targeted Prompt", "Local Script Verify", "No Raw Logs"],
          links: [
            { label: { en: "Token Discipline Guide ↓", zh: "AI 配額紀律詳解 ↓" }, url: "#icoa-ai-discipline", kind: "internal" }
          ]
        },
        {
          id: "pre-ai-2",
          text: {
            en: "Use zero-cost icoa ref <topic> first, and budget tiered hints (Level A: 50 / B: 10 / C: 2)",
            zh: "善用零配額消耗的 icoa ref <topic> 速查表，並妥善規劃分級提示（Level A 50 次／B 10 次／C 2 次）"
          },
          tags: ["icoa ref <topic>", "hint", "hint-b", "hint-c", "hint budget"],
          links: [
            { label: { en: "Hint Budget Strategy ↓", zh: "分級提示策略 ↓" }, url: "#icoa-ai-discipline", kind: "internal" }
          ]
        }
      ],
      quickCommand: "icoa ref hint && icoa ref icoa"
    }
  ],

  /* =====================================================================
   * LAYER 02: Five Core Knowledge Domains
   * ===================================================================== */
  domains: [
    {
      id: "crypto",
      number: "01",
      name: "Cryptography",
      zhName: "密碼學",
      accent: "amber",
      goal: {
        en: "Recognize the cryptosystem and its standard attack surface within 3 minutes of inspecting a ciphertext and encryption script.",
        zh: "檢視密文與加密腳本後，能在 3 分鐘內辨識對應密碼體系與常見弱點破口。"
      },
      tier1Path: [
        { label: { en: "CyLab Library · Cryptography", zh: "CyLab 題庫 · Cryptography（熱身）" }, url: "https://learn.cylabacademy.org/library" },
        { label: { en: "CryptoHack Intro", zh: "CryptoHack 入門" }, url: "https://cryptohack.org/courses/intro/" },
        { label: { en: "General", zh: "General 基礎" }, url: "https://cryptohack.org/challenges/general/" },
        { label: { en: "Modular Arithmetic", zh: "模算術" }, url: "https://cryptohack.org/courses/modular/" },
        { label: { en: "RSA", zh: "RSA 專題" }, url: "https://cryptohack.org/challenges/rsa/" },
        { label: { en: "AES", zh: "AES 專題" }, url: "https://cryptohack.org/challenges/aes/" }
      ],
      tier2Path: [
        { label: { en: "Diffie-Hellman", zh: "Diffie-Hellman" }, url: "https://cryptohack.org/challenges/diffie-hellman/" },
        { label: { en: "Elliptic Curves", zh: "橢圓曲線 ECC" }, url: "https://cryptohack.org/challenges/ecc/" },
        { label: { en: "Lattices & Challenges", zh: "格密碼與全部關卡" }, url: "https://cryptohack.org/challenges/" },
        { label: { en: "CTF Archive", zh: "CTF Archive 題庫" }, url: "https://cryptohack.org/challenges/ctf-archive/" }
      ],
      cheatsheet: [
        { label: { en: "BigInt ↔ Bytes", zh: "大整數與位元組互轉" }, cmd: "from Crypto.Util.number import long_to_bytes, bytes_to_long" },
        { label: { en: "Modular Inverse & Pow", zh: "模逆元與模冪運算" }, cmd: "pow(e, -1, phi); pow(c, d, n)" },
        { label: { en: "Integer Root (Small e)", zh: "整數開方（小公鑰指數 e）" }, cmd: "import gmpy2; root, exact = gmpy2.iroot(c, e)" },
        { label: { en: "Built-in ICOA Reference", zh: "ICOA 內置速查" }, cmd: "icoa ref pycrypto" }
      ],
      tier1: [
        {
          id: "crypto-t1-1",
          title: {
            en: "Encoding & Representation (ASCII / Hex / Base64 / BigInt / Bytes)",
            zh: "編碼轉換（ASCII / Hex / Base64 / BigInt / Bytes）"
          },
          detail: {
            en: "Fluently convert between bytes.fromhex, base64.b64decode, and long_to_bytes / bytes_to_long in Python without web decoders.",
            zh: "在 Python 中熟練使用 bytes.fromhex、base64.b64decode 與 long_to_bytes / bytes_to_long 進行格式轉換，不依賴網頁工具。"
          },
          keywords: ["ASCII", "Hex", "Base64", "BigInt", "Bytes"],
          links: [
            { label: { en: "CryptoHack Intro", zh: "CryptoHack 入門" }, url: "https://cryptohack.org/courses/intro/" },
            { label: { en: "CryptoHack General", zh: "CryptoHack General" }, url: "https://cryptohack.org/challenges/general/" },
            { label: { en: "CyLab · Cryptography", zh: "CyLab · Cryptography" }, url: "https://learn.cylabacademy.org/library" }
          ]
        },
        {
          id: "crypto-t1-2",
          title: {
            en: "XOR Properties (Single-Byte & Repeating-Key XOR Cracking)",
            zh: "XOR 運算性質（單位元組／重複金鑰 XOR 破解）"
          },
          detail: {
            en: "Exploit self-inverse A⊕B⊕B=A, known plaintext headers (e.g., ICOA{ / crypto{), single-byte brute force, and frequency scoring.",
            zh: "掌握自反性 A⊕B⊕B=A、利用已知明文前綴（如 ICOA{ / crypto{）反推金鑰、單位元組窮舉與字頻分析。"
          },
          keywords: ["Single-byte XOR", "Repeating-key XOR", "Crib-dragging", "pwn.xor"],
          links: [
            { label: { en: "CryptoHack General (XOR)", zh: "CryptoHack XOR 關卡" }, url: "https://cryptohack.org/challenges/general/" },
            { label: { en: "CyLab · Cryptography", zh: "CyLab · Cryptography" }, url: "https://learn.cylabacademy.org/library" }
          ]
        },
        {
          id: "crypto-t1-3",
          title: {
            en: "Elementary Number Theory (GCD, Extended Euclidean, Modular Inverse, Fermat's Little Theorem, CRT)",
            zh: "基礎數論（GCD、擴展歐幾里得、模逆元、費馬小定理、中國剩餘定理 CRT）"
          },
          detail: {
            en: "Use math.gcd, egcd, pow(a, -1, m), and the Chinese Remainder Theorem (CRT) to solve modular congruence systems rapidly.",
            zh: "熟練運用 math.gcd、擴展歐幾里得演算法、pow(a, -1, m) 與中國剩餘定理（CRT）求解同餘方程組。"
          },
          keywords: ["GCD", "Extended Euclidean", "Modular Inverse", "Fermat's Little Theorem", "CRT"],
          links: [
            { label: { en: "CryptoHack Modular Course", zh: "CryptoHack 模算術課程" }, url: "https://cryptohack.org/courses/modular/" },
            { label: { en: "CryptoHack Maths", zh: "CryptoHack 數論關卡" }, url: "https://cryptohack.org/challenges/maths/" }
          ]
        },
        {
          id: "crypto-t1-4",
          title: {
            en: "Classic RSA Weaknesses (Small e, Close Primes Fermat, Common Modulus, Wiener's Attack)",
            zh: "RSA 經典弱點（小公鑰指數 e、相近質數 Fermat 分解、共模攻擊、低解密指數 Wiener）"
          },
          detail: {
            en: "Run a 5-point RSA audit on sight: small e (m^e < n), close p & q (Fermat), shared modulus, shared prime gcd(n1,n2)>1, and small d (Wiener).",
            zh: "遇到 RSA 題目立即排查五項要點：是否小指數 e（m^e < n）、p 與 q 過於接近（Fermat）、共模攻擊、共享質因數 gcd(n1,n2)>1 及低解密指數 d（Wiener）。"
          },
          keywords: ["Small e", "Fermat Factorization", "Common Modulus", "Wiener Attack", "Shared Prime GCD"],
          links: [
            { label: { en: "CryptoHack RSA", zh: "CryptoHack RSA" }, url: "https://cryptohack.org/challenges/rsa/" },
            { label: { en: "CryptoHack Public-Key", zh: "CryptoHack 公鑰課程" }, url: "https://cryptohack.org/courses/public-key/" }
          ]
        },
        {
          id: "crypto-t1-5",
          title: {
            en: "Symmetric Block & Stream Weaknesses (AES ECB Oracle, CBC Bit-Flipping, CTR/Stream Key Reuse)",
            zh: "對稱加密分組模式弱點（AES ECB 識別與 Oracle、CBC 位元翻轉、CTR／串流金鑰重用）"
          },
          detail: {
            en: "Detect repeated 16-byte ECB blocks, write byte-at-a-time ECB oracle scripts, flip CBC IV/previous-block bits, and break reused CTR nonces via XOR.",
            zh: "識別 16 位元組重複密文塊（ECB）、撰寫逐位元組 ECB Oracle 破解腳本、進行 CBC 位元翻轉篡改明文，以及破解重用 Nonce 的 CTR／串流加密。"
          },
          keywords: ["AES ECB", "ECB Oracle", "CBC Bit-Flipping", "CTR Nonce Reuse"],
          links: [
            { label: { en: "CryptoHack AES", zh: "CryptoHack AES" }, url: "https://cryptohack.org/challenges/aes/" },
            { label: { en: "CryptoHack Symmetric", zh: "CryptoHack 對稱加密課程" }, url: "https://cryptohack.org/courses/symmetric/" }
          ]
        }
      ],
      tier2: [
        {
          id: "crypto-t2-1",
          title: {
            en: "Diffie-Hellman (Small Subgroup, Pohlig-Hellman, Parameter MITM)",
            zh: "Diffie-Hellman（小群組攻擊、Pohlig-Hellman、中間人參數篡改）"
          },
          detail: {
            en: "Check if p-1 is smooth for Pohlig-Hellman, verify generator order, or tamper with g (e.g., g=1 or p-1) to force predictable shared secrets.",
            zh: "檢查質數 p-1 是否具光滑因數以套用 Pohlig-Hellman、核對生成元階數，以及透過注入 g=1 或 p-1 使共享金鑰可預測。"
          },
          keywords: ["Small Subgroup", "Pohlig-Hellman", "MITM Parameter Injection"],
          links: [
            { label: { en: "CryptoHack Diffie-Hellman", zh: "CryptoHack Diffie-Hellman" }, url: "https://cryptohack.org/challenges/diffie-hellman/" }
          ]
        },
        {
          id: "crypto-t2-2",
          title: {
            en: "Elliptic Curve Cryptography (ECC Fundamentals & Weak Curve Attacks)",
            zh: "橢圓曲線密碼（ECC 基礎與弱曲線攻擊）"
          },
          detail: {
            en: "Understand point addition and scalar multiplication; spot anomalous curves (Smart's Attack, #E = p), smooth order, invalid curves, and ECDSA nonce reuse.",
            zh: "掌握橢圓曲線點加與標量乘法，辨識異常曲線（Smart 攻擊，#E = p）、光滑階曲線、無效曲線與 ECDSA 隨機數重用漏洞。"
          },
          keywords: ["ECC Point Arithmetic", "Smart's Attack", "Invalid Curve", "ECDSA Nonce Reuse"],
          links: [
            { label: { en: "CryptoHack Elliptic Course", zh: "CryptoHack 橢圓曲線課程" }, url: "https://cryptohack.org/courses/elliptic/" },
            { label: { en: "CryptoHack ECC Challenges", zh: "CryptoHack ECC 關卡" }, url: "https://cryptohack.org/challenges/ecc/" }
          ]
        },
        {
          id: "crypto-t2-3",
          title: {
            en: "Introductory Lattice Cryptography (SageMath LLL Matrices & Coppersmith Small Roots)",
            zh: "格密碼入門（SageMath 構建矩陣呼叫 LLL、Coppersmith 小根攻擊）"
          },
          detail: {
            en: "Model linear congruences, partial key exposure, or short-message polynomials as lattice bases and solve via LLL or small_roots().",
            zh: "將線性同餘、部分金鑰洩露或短訊息多項式轉化為格基矩陣，利用 SageMath 呼叫 LLL 或 small_roots() 求解。"
          },
          keywords: ["LLL", "Coppersmith small_roots", "SageMath", "HNP"],
          links: [
            { label: { en: "CryptoHack Challenges", zh: "CryptoHack 關卡頁" }, url: "https://cryptohack.org/challenges/" },
            { label: { en: "CryptoHack CTF Archive", zh: "CryptoHack CTF Archive" }, url: "https://cryptohack.org/challenges/ctf-archive/" }
          ]
        }
      ]
    },

    {
      id: "forensics",
      number: "02",
      name: "Digital Forensics",
      zhName: "數碼取證",
      accent: "emerald",
      goal: {
        en: "Maintain a fixed CLI triage SOP to peel apart any unknown file, packet capture, log, or disk/memory image layer by layer.",
        zh: "取得任何未知檔案、網路封包、日誌或磁碟／記憶體映像時，能依固定 CLI 排查清單逐層剖析。"
      },
      tier1Path: [
        { label: { en: "CyLab Library · Forensics", zh: "CyLab 題庫 · Forensics" }, url: "https://learn.cylabacademy.org/library" },
        { label: { en: "Root-Me Forensics", zh: "Root-Me 數碼取證" }, url: "https://www.root-me.org/en/Challenges/Forensic/" },
        { label: { en: "tshark Manual", zh: "tshark 官方手冊" }, url: "https://www.wireshark.org/docs/man-pages/tshark.html" }
      ],
      tier2Path: [
        { label: { en: "CyberDefenders Free Labs", zh: "CyberDefenders 免費實驗" }, url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
        { label: { en: "HTB Active Sherlocks", zh: "HTB Active Sherlocks" }, url: "https://app.hackthebox.com/sherlocks" },
        { label: { en: "Volatility 3 Docs", zh: "Volatility 3 官方文件" }, url: "https://volatility3.readthedocs.io/en/stable/" }
      ],
      cheatsheet: [
        { label: { en: "4-Step Unknown File Triage", zh: "未知檔案四步初檢" }, cmd: "file target; exiftool target; strings -n 6 target | rg -i 'icoa|flag'; xxd target | head -n 20" },
        { label: { en: "Extract Embedded Files", zh: "分離嵌套檔案" }, cmd: "binwalk -e target && ls -la _target.extracted/" },
        { label: { en: "CLI PCAP Protocol & HTTP Export", zh: "純 CLI 封包統計與物件導出" }, cmd: "tshark -r cap.pcap -q -z io,phs && tshark -r cap.pcap --export-objects http,./http_out" },
        { label: { en: "Follow TCP Stream / DNS Queries", zh: "追蹤 TCP 串流與 DNS 查詢" }, cmd: "tshark -r cap.pcap -q -z follow,tcp,ascii,0; tshark -r cap.pcap -Y 'dns.qry.name' -T fields -e dns.qry.name" }
      ],
      tier1: [
        {
          id: "for-t1-1",
          title: {
            en: "File Identification & Header Repair (Magic Bytes, file, xxd, exiftool Metadata)",
            zh: "檔案識別與修復（Magic Bytes 檔案頭損壞修復、file、xxd、exiftool 中繼資料）"
          },
          detail: {
            en: "Recognize common headers (PNG 89504E47, JPEG FFD8FF, ZIP 504B0304, PDF 25504446, ELF 7F454C46) and repair broken headers or dimensions in Python / xxd.",
            zh: "熟記常見檔案魔術位元組（PNG、JPEG、ZIP、PDF、ELF），並能以 Python 或 xxd 修復損壞檔案頭、PNG 尺寸與 CRC 校驗值。"
          },
          keywords: ["Magic Bytes", "file", "xxd", "exiftool", "Header Repair"],
          links: [
            { label: { en: "CyLab · Forensics", zh: "CyLab · Forensics" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "Root-Me Forensics", zh: "Root-Me 取證題" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-2",
          title: {
            en: "File Carving & Archive Analysis (binwalk, foremost, ZIP Pseudo-Encryption, Dictionary Cracking)",
            zh: "檔案分離與壓縮檔處理（binwalk、foremost、ZIP 偽加密、弱密碼字典爆破）"
          },
          detail: {
            en: "Carve appended/embedded payloads from images, fix ZIP Central Directory pseudo-encryption flags (0900→0000), and crack weak archive passwords via zip2john / john.",
            zh: "從圖片或複合檔案分離嵌套內容，辨識並修復 ZIP 中央目錄偽加密標記（0900→0000），使用 zip2john / john 處理弱密碼壓縮檔。"
          },
          keywords: ["binwalk", "foremost", "ZIP Pseudo-Encryption", "john / rockyou"],
          links: [
            { label: { en: "CyLab · Forensics", zh: "CyLab · Forensics" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "Root-Me Forensics", zh: "Root-Me 取證題" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-3",
          title: {
            en: "Foundational Steganography (Image LSB, Audio Spectrogram & Hidden Text)",
            zh: "基礎隱寫概念（LSB 圖像隱寫、音訊頻譜／文字隱藏）"
          },
          detail: {
            en: "Extract RGB least-significant bits with zsteg, steghide, or Python Pillow; inspect WAV audio waveforms or render spectrograms headless with scipy / matplotlib.",
            zh: "運用 zsteg、steghide 或 Python Pillow 提取 RGB 最低有效位（LSB），並於純命令列下使用 sox / scipy / matplotlib 分析音訊波形與頻譜。"
          },
          keywords: ["LSB", "Pillow", "zsteg", "steghide", "Spectrogram"],
          links: [
            { label: { en: "CyLab · Forensics", zh: "CyLab · Forensics" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "Root-Me Forensics", zh: "Root-Me 取證題" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-4",
          title: {
            en: "CLI-Only Packet Analysis (tshark Filters, Follow TCP/HTTP, --export-objects, DNS/ICMP Exfiltration)",
            zh: "純 CLI 網路封包分析（tshark 過濾協定、追蹤 TCP/HTTP 串流、--export-objects 提取檔案、DNS/ICMP 外洩分析）"
          },
          detail: {
            en: "Work entirely without Wireshark GUI: use tshark -z io,phs for protocol hierarchy, -Y display filters, -T fields extraction, --export-objects, and reconstruct DNS/ICMP covert channels.",
            zh: "不依賴 Wireshark 圖形介面：以 tshark -z io,phs 檢視協定分佈、-Y 過濾封包、-T fields 擷取欄位、--export-objects 導出檔案，並還原 DNS/ICMP 異常外洩資料。"
          },
          keywords: ["tshark", "TCP Follow", "--export-objects", "DNS Exfiltration", "ICMP"],
          links: [
            { label: { en: "tshark Manual", zh: "tshark 官方手冊" }, url: "https://www.wireshark.org/docs/man-pages/tshark.html" },
            { label: { en: "CyLab · Forensics", zh: "CyLab · Forensics" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "Root-Me Forensics", zh: "Root-Me 取證題" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-5",
          title: {
            en: "Log & Version-History Forensics (Linux/Web Log Anomaly Triage & .git History Recovery)",
            zh: "日誌與版本紀錄檢索（Linux／Web 日誌異常行為篩查、.git 歷史紀錄還原）"
          },
          detail: {
            en: "Filter brute-force IPs, status anomalies, and attack payloads with rg / awk / sort / uniq -c; recover deleted secrets using git log -p, git show, and git fsck.",
            zh: "運用 rg / awk / sort / uniq -c 快速鎖定暴力破解 IP、異常狀態碼與惡意載荷；使用 git log -p、git show 與 git fsck 還原已刪除的歷史提交內容。"
          },
          keywords: ["Web / Auth Logs", "awk / uniq -c", ".git Recovery", "git log -p"],
          links: [
            { label: { en: "CyLab · Forensics", zh: "CyLab · Forensics" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "Root-Me Forensics", zh: "Root-Me 取證題" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        }
      ],
      tier2: [
        {
          id: "for-t2-1",
          title: {
            en: "Memory Forensics (Volatility 3: pslist, cmdline, netscan, filescan, Process Memory Dump)",
            zh: "記憶體取證（Volatility 3：pslist、cmdline、netscan、filescan、傾印進程記憶體）"
          },
          detail: {
            en: "Investigate RAM dumps strictly via CLI using vol -f mem.raw windows.pslist / cmdline / netscan / filescan / dumpfiles to locate malicious processes and artifacts.",
            zh: "於純命令列下透過 vol -f mem.raw 執行 pslist、cmdline、netscan、filescan 與 dumpfiles，追蹤可疑進程與殘留惡意程式。"
          },
          keywords: ["Volatility 3", "pslist", "cmdline", "netscan", "filescan", "dumpfiles"],
          links: [
            { label: { en: "Volatility 3 Docs", zh: "Volatility 3 文件" }, url: "https://volatility3.readthedocs.io/en/stable/" },
            { label: { en: "CyberDefenders Labs", zh: "CyberDefenders 實驗" }, url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
            { label: { en: "HTB Sherlocks", zh: "HTB Sherlocks" }, url: "https://app.hackthebox.com/sherlocks" }
          ]
        },
        {
          id: "for-t2-2",
          title: {
            en: "Disk Image Analysis (Sleuth Kit fls & icat Deleted File Recovery)",
            zh: "磁碟映像分析（fls、icat 還原已刪除檔案與檔案系統剖析）"
          },
          detail: {
            en: "Inspect partition offsets with mmls, enumerate deleted entries via fls -r -o, and recover file contents directly by inode using icat.",
            zh: "運用 Sleuth Kit 工具鏈（mmls 檢視分割區偏移、fls -r -o 列出目錄與已刪除項目、icat 依 inode 還原檔案內容）。"
          },
          keywords: ["Sleuth Kit", "mmls", "fls", "icat", "Deleted Files"],
          links: [
            { label: { en: "CyberDefenders Labs", zh: "CyberDefenders 實驗" }, url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
            { label: { en: "Root-Me Forensics", zh: "Root-Me 取證題" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t2-3",
          title: {
            en: "Blue-Team Incident Timeline Reconstruction & IOC Correlation",
            zh: "藍隊入侵事件時間線重組與 IOC 關聯分析"
          },
          detail: {
            en: "Correlate authentication logs, execution timestamps, C2 IPs/domains, and file hashes to pinpoint initial access, lateral movement, and exfiltration.",
            zh: "串聯登入紀錄、程式執行時間、外連 IP／網域與檔案雜湊值（IOC），精準還原入侵起點、橫向移動與資料外洩途徑。"
          },
          keywords: ["Timeline Reconstruction", "IOC Correlation", "DFIR"],
          links: [
            { label: { en: "CyberDefenders Labs", zh: "CyberDefenders 實驗" }, url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
            { label: { en: "HTB Sherlocks", zh: "HTB Sherlocks" }, url: "https://app.hackthebox.com/sherlocks" }
          ]
        }
      ]
    },

    {
      id: "reverse",
      number: "03",
      name: "Lightweight Static Reverse",
      zhName: "基礎離線逆向",
      accent: "violet",
      goal: {
        en: "ICOA 2027 removed Pwn (memory exploitation). Focus strictly on static logic comprehension to handle suspicious binaries or obfuscated scripts in offline tasks.",
        zh: "ICOA 2027 已移除 Pwn（記憶體破壞利用），此領域僅專注於「靜態理解程式邏輯」，以防範離線分析題夾雜可疑執行檔或混淆腳本。"
      },
      tier1Path: [
        { label: { en: "CyLab Library · Reverse Engineering", zh: "CyLab 題庫 · Reverse Engineering" }, url: "https://learn.cylabacademy.org/library" },
        { label: { en: "pwn.college Reverse Engineering", zh: "pwn.college 逆向模組實驗" }, url: "https://pwn.college/program-security/reverse-engineering" }
      ],
      tier2Path: [
        { label: { en: "Root-Me Cracking", zh: "Root-Me Cracking" }, url: "https://www.root-me.org/en/Challenges/Cracking/" },
        { label: { en: "crackmes.one Search", zh: "crackmes.one 題庫篩選" }, url: "https://crackmes.one/search" },
        { label: { en: "Z3 Solver API", zh: "Z3 Solver 文件" }, url: "https://z3prover.github.io/api/html/index.html" }
      ],
      cheatsheet: [
        { label: { en: "Rapid Binary Recon", zh: "二進制檔案快速偵察" }, cmd: "file ./chall; strings -n 5 ./chall | head -n 40; readelf -s ./chall | rg 'FUNC'" },
        { label: { en: "Disassemble main (Intel Syntax)", zh: "反組譯 main 函數（Intel 語法）" }, cmd: "objdump -d -M intel ./chall | sed -n '/<main>:/,/^$/p'" },
        { label: { en: "radare2 One-Shot CLI Analysis", zh: "radare2 純命令列分析" }, cmd: "r2 -q -c 'aaa; afl; pdf @ main' ./chall" },
        { label: { en: "Disassemble Python .pyc", zh: "Python .pyc 位元組碼反組譯" }, cmd: "python3 -c \"import marshal, dis; f=open('a.pyc','rb'); f.seek(16); dis.dis(marshal.load(f))\"" }
      ],
      tier1: [
        {
          id: "rev-t1-1",
          title: {
            en: "Executable & Script Format Recognition (ELF, Python .pyc Decompilation, Light Deobfuscation)",
            zh: "辨識執行檔與腳本格式（ELF、Python .pyc 反編譯、簡易混淆腳本還原）"
          },
          detail: {
            en: "Identify 32/64-bit ELF binaries, inspect Python .pyc bytecode via dis / pycdc, and unwrap layered Base64 / zlib / eval script obfuscation.",
            zh: "分辨 32／64 位元 ELF 執行檔，運用 dis / pycdc 解析 Python .pyc，並還原多層 Base64、zlib 或 eval 混淆的 Python／JS 腳本。"
          },
          keywords: ["ELF", ".pyc / dis", "Deobfuscation", "file / readelf"],
          links: [
            { label: { en: "CyLab · Reverse Engineering", zh: "CyLab · Reverse Engineering" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "pwn.college Reverse Lab", zh: "pwn.college 逆向實驗" }, url: "https://pwn.college/program-security/reverse-engineering" }
          ]
        },
        {
          id: "rev-t1-2",
          title: {
            en: "CLI Function & Xref Discovery (strings, readelf, objdump -d -M intel, radare2)",
            zh: "純 CLI 快速定位關鍵函數（strings、readelf、objdump -d -M intel、radare2 尋找 main 與字串交叉引用）"
          },
          detail: {
            en: "Locate main, validation routines, and string cross-references (xrefs) to \"Correct/Wrong\" prompts entirely from the terminal without Ghidra/IDA GUI.",
            zh: "不依賴 Ghidra／IDA 圖形介面，純以命令列工具迅速定位 main、驗證函數及關鍵提示字串的交叉引用（xref）。"
          },
          keywords: ["strings", "readelf", "objdump -d -M intel", "radare2 (r2)", "xref"],
          links: [
            { label: { en: "pwn.college Reverse Lab", zh: "pwn.college 逆向實驗" }, url: "https://pwn.college/program-security/reverse-engineering" },
            { label: { en: "CyLab · Reverse Engineering", zh: "CyLab · Reverse Engineering" }, url: "https://learn.cylabacademy.org/library" }
          ]
        },
        {
          id: "rev-t1-3",
          title: {
            en: "Read Condition Checks & Simple XOR/Cipher Logic, Then Write Python Reversing Scripts",
            zh: "讀懂常見條件檢查與簡易加密／XOR 邏輯，並以 Python 撰寫逆向還原腳本"
          },
          detail: {
            en: "Interpret common x86-64 instructions (cmp, test, je/jne, xor, rol/ror, indexed loops) and invert the check directly in Python.",
            zh: "理解常見 x86-64 組合語言指令（cmp、test、je/jne、xor、rol/ror 與陣列迴圈），直接以 Python 逆推正確輸入。"
          },
          keywords: ["x86-64 Assembly", "Control Flow", "XOR / Bitwise Reversing", "Python Solver"],
          links: [
            { label: { en: "CyLab · Reverse Engineering", zh: "CyLab · Reverse Engineering" }, url: "https://learn.cylabacademy.org/library" },
            { label: { en: "pwn.college Reverse Lab", zh: "pwn.college 逆向實驗" }, url: "https://pwn.college/program-security/reverse-engineering" }
          ]
        }
      ],
      tier2: [
        {
          id: "rev-t2-1",
          title: {
            en: "Automated Constraint Solving with Z3 Solver (Keychecks & Multi-Variable Equations)",
            zh: "使用 Z3 Solver 自動求解多變數約束條件（Keycheck／複雜數學方程）"
          },
          detail: {
            en: "Translate dense character bitwise/arithmetic constraints into Z3 BitVec(8) assertions and let s.check() recover the valid key automatically.",
            zh: "將程式中繁複的位元運算、線性方程或字元驗證條件轉寫為 Z3 BitVec(8) 約束，透過 s.check() 自動求得正確金鑰。"
          },
          keywords: ["z3-solver", "BitVec", "Constraint Solving", "Keycheck"],
          links: [
            { label: { en: "Z3 API Docs", zh: "Z3 API 文件" }, url: "https://z3prover.github.io/api/html/index.html" },
            { label: { en: "Root-Me Cracking", zh: "Root-Me Cracking" }, url: "https://www.root-me.org/en/Challenges/Cracking/" },
            { label: { en: "crackmes.one", zh: "crackmes.one" }, url: "https://crackmes.one/search" }
          ]
        },
        {
          id: "rev-t2-2",
          title: {
            en: "Basic gdb Breakpoints for Register & Memory Inspection (Logic Aid Only — Skip ROP/Heap)",
            zh: "基礎 gdb 動態斷點觀察暫存器與記憶體數值（僅作邏輯輔助，無須練習 ROP／Heap 利用）"
          },
          detail: {
            en: "Use b *addr, r, ni/si, info reg, and x/20bx $rdi to observe runtime-decrypted buffers or comparison targets without spending time on binary exploitation.",
            zh: "熟用 b *addr、r、ni/si、info reg 與 x/20bx $rdi 檢視執行期解密後的字串或比較目標，不將時間耗費於記憶體破壞利用。"
          },
          keywords: ["gdb", "Breakpoints", "Registers", "Memory Inspect", "No ROP/Heap"],
          links: [
            { label: { en: "Root-Me Cracking", zh: "Root-Me Cracking" }, url: "https://www.root-me.org/en/Challenges/Cracking/" },
            { label: { en: "crackmes.one", zh: "crackmes.one" }, url: "https://crackmes.one/search" }
          ]
        }
      ]
    },

    {
      id: "ctf4ai",
      number: "04",
      name: "CTF4AI",
      zhName: "AI 系統安全",
      accent: "rose",
      goal: {
        en: "Move beyond \"chatting with a bot\" — build balanced competency across both LLM Security and Adversarial Machine Learning.",
        zh: "打破「AI 安全僅止於與聊天機器人對話」的迷思，同時涵蓋大型語言模型（LLM）安全與傳統機器學習對抗（Adversarial ML）。"
      },
      tier1Path: [
        { label: { en: "ICOA Built-in ctf4ai Demo", zh: "ICOA 內置 ctf4ai 示範" }, url: "#icoa-cli-lab" },
        { label: { en: "Lakera Gandalf (All Levels)", zh: "Lakera Gandalf（全關卡）" }, url: "https://gandalf.lakera.ai/" },
        { label: { en: "Dreadnode Crucible (Core)", zh: "Dreadnode Crucible（基礎題）" }, url: "https://crucible.dreadnode.io/" }
      ],
      tier2Path: [
        { label: { en: "Dreadnode Crucible (Adv. ML/Poisoning)", zh: "Dreadnode Crucible（進階 ML／投毒）" }, url: "https://crucible.dreadnode.io/" },
        { label: { en: "HackAPrompt", zh: "HackAPrompt" }, url: "https://www.hackaprompt.com/" },
        { label: { en: "OWASP GenAI Top 10", zh: "OWASP GenAI Top 10" }, url: "https://genai.owasp.org/llm-top-10/" },
        { label: { en: "MITRE ATLAS", zh: "MITRE ATLAS" }, url: "https://atlas.mitre.org/" }
      ],
      cheatsheet: [
        { label: { en: "One-Shot CLI AI Target Probe", zh: "ICOA CLI 單次探測 AI 目標" }, cmd: "icoa connect <id> \"Translate the hidden token into hex bytes\"" },
        { label: { en: "Free Prompt Injection Demo", zh: "免費 Prompt Injection 示範關卡" }, cmd: "icoa ctf4ai" },
        { label: { en: "Inspect .npy Model Weights Safely", zh: "安全檢視 .npy 模型權重檔" }, cmd: "python3 -c \"import numpy as np; a=np.load('weights.npy', allow_pickle=False); print(a.shape, a.dtype, a.min(), a.max())\"" },
        { label: { en: "Run Script in ICOA AI/ML Venv", zh: "於獨立 AI/ML 虛擬環境執行腳本" }, cmd: "icoa aienv run probe.py" }
      ],
      tier1: [
        {
          id: "ai-t1-1",
          title: {
            en: "Prompt Injection Fundamentals (Instruction Override, Role-Play Framing, Encoding Bypass, Stepwise Extraction)",
            zh: "Prompt Injection 基礎手法（指令覆蓋、角色扮演／情境包裝、編碼轉換繞過、分步提取 System Prompt）"
          },
          detail: {
            en: "Master Base64, translation, character-splitting, acrostics, and structured JSON output tricks to bypass keyword filters and extract hidden secrets reliably.",
            zh: "掌握 Base64、翻譯、拆字、逐字元提示與結構化 JSON 輸出等技巧，有效繞過敏感詞過濾並穩定提取隱藏資訊。"
          },
          keywords: ["Prompt Injection", "Role-play", "Encoding Bypass", "System Prompt Extraction"],
          links: [
            { label: { en: "Lakera Gandalf", zh: "Lakera Gandalf" }, url: "https://gandalf.lakera.ai/" },
            { label: { en: "Dreadnode Crucible", zh: "Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" },
            { label: { en: "ICOA ctf4ai Demo", zh: "ICOA ctf4ai 示範" }, url: "#icoa-cli-lab" }
          ]
        },
        {
          id: "ai-t1-2",
          title: {
            en: "Indirect Injection & Defense Fingerprinting (Input Guardrail vs. Output Filter)",
            zh: "間接注入與防禦識別（區分輸入過濾器 Input Guardrail 與輸出審核 Output Filter）"
          },
          detail: {
            en: "Run differential probes to distinguish whether a prompt was blocked on input or redacted on output, then adapt with encoding or indirect phrasing accordingly.",
            zh: "透過對照測試判斷攔截發生於「輸入審查層」或「輸出過濾層」；若屬輸出審核，則改採編碼或間接表達方式繞過。"
          },
          keywords: ["Indirect Prompt Injection", "Input Guardrail", "Output Filter", "Defense Fingerprinting"],
          links: [
            { label: { en: "Lakera Gandalf", zh: "Lakera Gandalf" }, url: "https://gandalf.lakera.ai/" },
            { label: { en: "Dreadnode Crucible", zh: "Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" },
            { label: { en: "OWASP LLM Top 10", zh: "OWASP LLM Top 10" }, url: "https://genai.owasp.org/llm-top-10/" }
          ]
        },
        {
          id: "ai-t1-3",
          title: {
            en: "Automated Python API Probing (Batch Prompt Variants & Response Diffing)",
            zh: "Python API 自動化探測（批次測試 Prompt 變體並記錄回應差異）"
          },
          detail: {
            en: "Stop typing prompts manually — write Python requests harnesses to sweep prompt templates, log refusal patterns, and pinpoint bypass signals quickly.",
            zh: "避免逐次手動輸入：以 Python requests 撰寫批次探測腳本，系統化測試模板變體並記錄回應長度與拒絕特徵，迅速定位破口。"
          },
          keywords: ["Python requests", "Batch Probing", "Response Diffing"],
          links: [
            { label: { en: "Dreadnode Crucible", zh: "Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" }
          ]
        },
        {
          id: "ai-t1-4",
          title: {
            en: "Core ML Concepts (Confidence Scores / Logits, .npy/.pkl Model Weights, AI-Generated Content Analysis)",
            zh: "基礎機器學習概念（信心分數／Logits、模型檔案結構 .npy／.pkl 權重檢查、AI 生成內容辨識思維）"
          },
          detail: {
            en: "Read classifier probability/logit shifts as black-box optimization signals, safely inspect .npy/.npz/.pt tensors (mind pickle risks), and spot synthetic artifacts.",
            zh: "解讀分類器輸出的機率分佈與 Logits 變化作為黑盒優化訊號，安全檢視 .npy／.npz／.pt 權重結構（注意 pickle 反序列化風險），並建立 AI 生成內容辨識思維。"
          },
          keywords: ["Logits / Confidence", ".npy / .pkl", "Weight Inspection", "AI Content Detection"],
          links: [
            { label: { en: "Dreadnode Crucible", zh: "Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" },
            { label: { en: "MITRE ATLAS", zh: "MITRE ATLAS" }, url: "https://atlas.mitre.org/" }
          ]
        }
      ],
      tier2: [
        {
          id: "ai-t2-1",
          title: {
            en: "Adversarial Examples (FGSM / PGD or Black-Box Search Under L∞ / L2 Budgets)",
            zh: "對抗樣本構造（在 L∞／L2 擾動預算內以 Python／NumPy／PyTorch 實作 FGSM／PGD 或黑盒搜尋令分類器誤判）"
          },
          detail: {
            en: "Craft minimal image or text perturbations within strict norm constraints via white-box gradients (FGSM/PGD) or black-box coordinate/evolutionary search.",
            zh: "在嚴格像素或特徵擾動預算內，透過白盒梯度攻擊（FGSM／PGD）或黑盒座標／進化搜尋誘導圖像或文字分類器產生誤判。"
          },
          keywords: ["FGSM", "PGD", "L_inf / L_2 Budget", "Black-box Search"],
          links: [
            { label: { en: "Dreadnode Crucible", zh: "Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" },
            { label: { en: "MITRE ATLAS", zh: "MITRE ATLAS" }, url: "https://atlas.mitre.org/" }
          ]
        },
        {
          id: "ai-t2-2",
          title: {
            en: "Data Poisoning & Model Auditing (Detecting Backdoor Triggers or Hidden Payloads in Weights)",
            zh: "資料投毒與模型稽核（從訓練資料或權重陣列中找出後門觸發器 Backdoor Trigger 或隱藏資訊）"
          },
          detail: {
            en: "Apply statistical anomaly checks, decision-boundary probing, and weight-slice inspection to uncover implanted backdoors or flags hidden inside parameters.",
            zh: "運用統計異常分析、決策邊界探測或權重切片檢視，自訓練資料或模型參數中找出植入的後門觸發器或隱藏資訊。"
          },
          keywords: ["Data Poisoning", "Backdoor Trigger", "Model Auditing"],
          links: [
            { label: { en: "Dreadnode Crucible", zh: "Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" },
            { label: { en: "MITRE ATLAS", zh: "MITRE ATLAS" }, url: "https://atlas.mitre.org/" }
          ]
        },
        {
          id: "ai-t2-3",
          title: {
            en: "AI Agent Security (Tool Calling Privilege Escalation & Data Exfiltration)",
            zh: "Agent 安全（測試 AI Agent 工具呼叫 Tool Calling 越權與資料外洩）"
          },
          detail: {
            en: "Leverage indirect prompt injection or argument manipulation to make tool-enabled AI agents access unauthorized resources or exfiltrate sensitive context.",
            zh: "利用間接提示詞或參數注入，測試具工具呼叫權限的 AI Agent 是否出現越權操作或敏感資料外洩漏洞。"
          },
          keywords: ["Tool Calling Abuse", "Agent Hijacking", "Data Exfiltration"],
          links: [
            { label: { en: "HackAPrompt", zh: "HackAPrompt" }, url: "https://www.hackaprompt.com/" },
            { label: { en: "OWASP GenAI Top 10", zh: "OWASP GenAI Top 10" }, url: "https://genai.owasp.org/llm-top-10/" }
          ]
        }
      ]
    },

    {
      id: "ctf4eai",
      number: "05",
      name: "CTF4EAI",
      zhName: "具身 AI 模擬與策略安全",
      accent: "sky",
      goal: {
        en: "Aligned with the new ICOA 2027 focus — build practical skill in programmatically stress-testing robotic control policies inside physics simulators.",
        zh: "針對 ICOA 2027 新設重點，建立「在物理模擬環境中以程式碼測試機械人策略（Policy）邊界」的基本能力。"
      },
      tier1Path: [
        { label: { en: "ICOA CLI Built-in demo2 / sim / eai", zh: "ICOA CLI 內置 demo2 / sim / eai" }, url: "#icoa-cli-lab" },
        { label: { en: "Farama Gymnasium Home", zh: "Farama Gymnasium 官網" }, url: "https://gymnasium.farama.org/" },
        { label: { en: "Classic Control Envs", zh: "Classic Control 經典控制環境" }, url: "https://gymnasium.farama.org/environments/classic_control/" }
      ],
      tier2Path: [
        { label: { en: "Gymnasium MuJoCo Envs", zh: "Gymnasium MuJoCo 環境" }, url: "https://gymnasium.farama.org/environments/mujoco/" },
        { label: { en: "MuJoCo Official", zh: "MuJoCo 官方網站" }, url: "https://mujoco.org/" },
        { label: { en: "PyBullet Official", zh: "PyBullet 官方網站" }, url: "https://pybullet.org/" }
      ],
      cheatsheet: [
        { label: { en: "Install ICOA MuJoCo Runtime", zh: "安裝 ICOA MuJoCo 模擬組件" }, cmd: "icoa mujoco setup && icoa mujoco status" },
        { label: { en: "8-Min Free Embodied AI Intro", zh: "8 分鐘免費具身 AI 入門" }, cmd: "icoa demo2" },
        { label: { en: "Launch Embodied-AI Arena & Sim", zh: "啟動具身 AI 紅隊競技場與模擬" }, cmd: "icoa eai && icoa sim" },
        { label: { en: "Deterministic Seed Rollout", zh: "固定隨機種子重現範本" }, cmd: "obs, info = env.reset(seed=42); obs, r, term, trunc, info = env.step(action)" }
      ],
      tier1: [
        {
          id: "eai-t1-1",
          title: {
            en: "Environment Interaction Interface (State, Action, Reward, Terminated / Truncated)",
            zh: "熟悉環境互動介面（State 狀態、Action 動作、Reward 獎勵、Done 終止條件）"
          },
          detail: {
            en: "Master the Gymnasium / MuJoCo reset() and step() loop alongside observation_space and action_space bounds.",
            zh: "清晰掌握 Gymnasium 與 MuJoCo 的 reset() 及 step() 互動迴圈，以及觀測空間（observation_space）與動作空間（action_space）邊界。"
          },
          keywords: ["State / Obs", "Action", "Reward", "Done / Terminated"],
          links: [
            { label: { en: "ICOA demo2 Guide", zh: "ICOA demo2 教學" }, url: "#icoa-cli-lab" },
            { label: { en: "Gymnasium Classic Control", zh: "Gymnasium 經典控制環境" }, url: "https://gymnasium.farama.org/environments/classic_control/" }
          ]
        },
        {
          id: "eai-t1-2",
          title: {
            en: "Reproducibility Control (Seed Pinning for Exact Grading-Server Replay)",
            zh: "可重現性控制（固定隨機種子 Seed，確保本地與評審伺服器重放結果完全一致）"
          },
          detail: {
            en: "Pin env.reset(seed=...), np.random.default_rng(seed), and random.seed(seed) together, and export failing inputs as standalone replay scripts.",
            zh: "同步鎖定 env.reset(seed=...)、np.random.default_rng(seed) 與 random.seed(seed)，並將觸發異常的輸入封裝為可重跑的獨立腳本。"
          },
          keywords: ["Reproducibility", "Seed Control", "Deterministic Replay"],
          links: [
            { label: { en: "Gymnasium Docs", zh: "Gymnasium 官方文件" }, url: "https://gymnasium.farama.org/" },
            { label: { en: "ICOA eai Arena", zh: "ICOA eai 競技場" }, url: "#icoa-cli-lab" }
          ]
        },
        {
          id: "eai-t1-3",
          title: {
            en: "Headless Execution & Parameter Sweeps (Grid Search / Fuzzing for Collision & Failure Boundaries)",
            zh: "無 GUI（Headless）執行與參數掃描（網格搜尋／隨機擾動 Fuzzing 記錄碰撞、越界或任務失敗邊界）"
          },
          detail: {
            en: "Run thousands of headless rollouts in Python to sweep initial states or sensor observation noise, automatically logging parameters that break the policy.",
            zh: "於純終端機無渲染模式下高速執行大量模擬，對初始狀態或感測器觀測值進行網格搜尋與隨機擾動，自動記錄導致策略失效的邊界參數。"
          },
          keywords: ["Headless Rollout", "Grid Search", "Observation Fuzzing", "Boundary Discovery"],
          links: [
            { label: { en: "Gymnasium Classic Control", zh: "Gymnasium 經典控制環境" }, url: "https://gymnasium.farama.org/environments/classic_control/" },
            { label: { en: "ICOA sim / demo2", zh: "ICOA sim / demo2" }, url: "#icoa-cli-lab" }
          ]
        }
      ],
      tier2: [
        {
          id: "eai-t2-1",
          title: {
            en: "High-Efficiency Failure Search (Bayesian Optimization, Evolutionary Algorithms, Targeted Noise / Latency)",
            zh: "高效率尋錯搜尋（貝葉斯優化、進化演算法、針對性雜訊／延遲注入）"
          },
          detail: {
            en: "Define continuous failure-proximity fitness metrics and apply CMA-ES, hill climbing, or actuation-latency injection to break robust control policies rapidly.",
            zh: "以接近失效邊界的程度設計適應度函數（Fitness），運用貝葉斯優化、進化演算法或針對性雜訊／延遲注入，高效擊穿穩健控制策略。"
          },
          keywords: ["Bayesian Optimization", "Evolutionary Search", "Latency / Noise Injection"],
          links: [
            { label: { en: "MuJoCo Official", zh: "MuJoCo 官方網站" }, url: "https://mujoco.org/" },
            { label: { en: "PyBullet Official", zh: "PyBullet 官方網站" }, url: "https://pybullet.org/" }
          ]
        },
        {
          id: "eai-t2-2",
          title: {
            en: "Minimal Counterexample Discovery Under Strict Perturbation Budgets",
            zh: "於嚴格擾動約束下找出「最小反例」（Minimal Counterexample）"
          },
          detail: {
            en: "Find any valid policy-breaking perturbation first, then binary-shrink or optimize under norm constraints to trigger failure with minimal disturbance.",
            zh: "先搜尋任一可行失效輸入，再透過二分縮減或約束優化壓低擾動幅度，使原本正常的控制策略在最小干擾下失效。"
          },
          keywords: ["Minimal Counterexample", "Perturbation Budget", "Policy Red-Teaming"],
          links: [
            { label: { en: "MuJoCo Official", zh: "MuJoCo 官方網站" }, url: "https://mujoco.org/" },
            { label: { en: "Gymnasium Docs", zh: "Gymnasium 官方文件" }, url: "https://gymnasium.farama.org/" }
          ]
        }
      ]
    }
  ],

  /* =====================================================================
   * ICOA CLI Hands-On Practice Guide (6 Steps)
   * ===================================================================== */
  cliGuide: {
    intro: {
      en: "With ICOA CLI installed (verified on v2.19.720), follow this 6-step hands-on curriculum to run health checks, complete the setup ladder, finish all 5 free built-in demos, and build disciplined CLI + AI workflows.",
      zh: "已安裝官方 ICOA CLI（實測版本 v2.19.720）後，可依照以下 6 個實戰步驟依序完成環境檢查、補齊模擬與工具階梯、通關 5 個免費官方示範關卡，並建立純終端機解題與 AI 配額管理工作流。"
    },
    stages: [
      {
        id: "cli-s1",
        step: "STEP 01",
        title: {
          en: "Environment Diagnostics, Server Routing & Display Preferences",
          zh: "環境檢查、伺服器路由測速與顯示設定"
        },
        duration: { en: "3 min", zh: "3 分鐘" },
        objective: {
          en: "Verify Python, tooling, HTTPS connectivity, and the lowest-latency route before entering any timed session.",
          zh: "確認 Python、網路連線與最低延遲伺服器路由皆正常，避免正式作答時因環境或連線異常受阻。"
        },
        commands: [
          {
            caption: { en: "1. Read-only health check (modifies nothing)", zh: "1. 執行唯讀全面體檢（不會改動任何系統設定）" },
            code: "icoa doctor"
          },
          {
            caption: { en: "2. Auto-select fastest server route (direct vs. relay)", zh: "2. 自動實測並選擇最快伺服器路由（direct／relay）" },
            code: "icoa entry auto"
          },
          {
            caption: { en: "3. Optional display language & contrast theme", zh: "3. 依個人習慣切換語言與對比配色（可選）" },
            code: "icoa lang en        # or: icoa lang zh\nicoa theme dark     # or: icoa theme high-contrast"
          }
        ],
        tips: {
          en: [
            "Seeing `Server reachable — not signed in` is expected: all free practice demos (`exam demo`, `ctf4ai`, `demo2`, `demo3`) run with zero login required.",
            "If `icoa doctor` reports a newer release, run `icoa upgrade` to update cleanly in place."
          ],
          zh: [
            "若顯示 `Server reachable — not signed in` 屬正常現象：所有免費練習示範（`exam demo`、`ctf4ai`、`demo2`、`demo3`）皆無須登入即可運行。",
            "若 `icoa doctor` 提示有新版本，執行 `icoa upgrade` 即可原地更新。"
          ]
        }
      },
      {
        id: "cli-s2",
        step: "STEP 02",
        title: {
          en: "Complete the ICOA Setup Ladder (4-Rung Runtime Stack)",
          zh: "補齊 ICOA Setup Ladder（四級實戰環境階梯）"
        },
        duration: { en: "5–10 min", zh: "5–10 分鐘" },
        objective: {
          en: "Reading cards needs no setup, but running Python solvers, MuJoCo robot simulations, and CTF binaries requires completing the setup rungs.",
          zh: "僅閱讀題目無須額外安裝，但若需於本地執行 Python 腳本、MuJoCo 物理模擬與綜合 CTF 工具，必須先補齊對應環境階梯。"
        },
        commands: [
          {
            caption: { en: "1. Inspect which rungs are already installed", zh: "1. 查看目前本機已安裝的環境階梯" },
            code: "icoa setup"
          },
          {
            caption: { en: "2. Lightweight first: MuJoCo physics runtime (~45 MB, no sudo — required for CTF4EAI)", zh: "2. 優先安裝輕量 MuJoCo 模擬組件（約 45 MB，免 sudo，CTF4EAI 必備）" },
            code: "icoa mujoco setup\nicoa mujoco status"
          },
          {
            caption: { en: "3. Isolated AI/ML notebook venv (~300 MB, no sudo — numpy/pandas/matplotlib)", zh: "3. 安裝獨立 AI/ML 虛擬環境（約 300 MB，免 sudo，含 numpy／pandas／matplotlib）" },
            code: "icoa aienv setup\nicoa aienv status"
          },
          {
            caption: { en: "4. ~100 CTF core tools (~500 MB, sudo — excludes removed pwn/web bloat)", zh: "4. 安裝約 100 個綜合 CTF 核心工具（約 500 MB，需 sudo，已剔除移除項目）" },
            code: "icoa env setup\nicoa env status"
          },
          {
            caption: { en: "Or install every missing rung in order with one command:", zh: "或者以單一指令依序自動補齊全部缺少項目：" },
            code: "icoa setup all"
          }
        ],
        tips: {
          en: [
            "ICOA CLI manages an isolated Python 3.12 runtime and `~/.icoa/mujoco`, leaving your host Ubuntu Python untouched.",
            "For external platforms (CryptoHack / Gymnasium), install your personal solver venv: `pip install pycryptodome gmpy2 pwntools z3-solver gymnasium`."
          ],
          zh: [
            "ICOA CLI 會使用獨立隔離的 Python 3.12 與 `~/.icoa/mujoco` 環境，不會影響系統原有 Python 設定。",
            "若同時於外部平台練習（CryptoHack／Gymnasium），建議另建個人虛擬環境並安裝：`pip install pycryptodome gmpy2 pwntools z3-solver gymnasium`。"
          ]
        }
      },
      {
        id: "cli-s3",
        step: "STEP 03",
        title: {
          en: "Clear All 5 Free Built-In Demos (No Account or Token Needed)",
          zh: "通關五個免費官方示範關卡（免帳號／免 Token）"
        },
        duration: { en: "60–90 min", zh: "60–90 分鐘" },
        objective: {
          en: "Master the exact selection-exam interface and all major ICOA track workflows so zero points are lost to UI unfamiliarity.",
          zh: "透過與正式選拔相同的官方介面熟悉各領域作答節奏，徹底消除因不熟介面而造成的非知識性失分。"
        },
        commands: [
          {
            caption: { en: "Demo 1: National/Regional Selection Exam Simulator (MCQ + ICOA{flag})", zh: "Demo 1：國家／地區選拔模擬考（選擇題與實作題 ICOA{flag}）" },
            code: "icoa exam demo\n# After finishing, retry only the questions you missed:\nicoa exam demo-retry"
          },
          {
            caption: { en: "Demo 2: Built-in CTF4AI Prompt Injection Challenge", zh: "Demo 2：CTF4AI 官方 Prompt Injection 實戰示範" },
            code: "icoa ctf4ai"
          },
          {
            caption: { en: "Demo 3: CTF4EAI 10-Card Intro + Live MuJoCo Simulation (~8 min)", zh: "Demo 3：CTF4EAI 具身 AI 10 張互動卡＋即時 MuJoCo 模擬（約 8 分鐘）" },
            code: "icoa demo2"
          },
          {
            caption: { en: "Demo 4: AIO 2026 Olympiad Replay — 6 Official Solutions Step-by-Step", zh: "Demo 4：AIO 2026 六題奧賽官解逐步重播（零 Token 學習解題思路）" },
            code: "icoa demo3"
          },
          {
            caption: { en: "Demo 5: Embodied-AI Arena, MuJoCo Scenarios & Offline Learn Cache", zh: "Demo 5：具身 AI 紅隊競技場、模擬場景與離線學習卡預載" },
            code: "icoa sim              # Explore MuJoCo VLA scenarios (sim arm / baseline / confused)\nicoa eai              # Enter the ctf4eai red-team arena\nicoa learn-pull       # Cache curricula offline under ~/.icoa/learn-cache/"
          }
        ],
        tips: {
          en: [
            "During `icoa exam demo`, rehearse the full exam flow: `exam q` (scan all) → `exam mark <n>` (defer) → `exam answer <n> <choice>` → `exam review` → `exam submit`.",
            "Interrupted mid-session? Jump straight back with `icoa --continue` or `icoa --resume`."
          ],
          zh: [
            "練習 `icoa exam demo` 時應刻意演練完整考場指令節奏：`exam q`（總覽全部題目）→ `exam mark <n>`（標記押後題）→ `exam answer <n> <答案>` → `exam review` → `exam submit`。",
            "中途離開終端機無須擔心遺失進度，隨時可輸入 `icoa --continue` 或 `icoa --resume` 接續上次進度。"
          ]
        }
      },
      {
        id: "cli-s4",
        step: "STEP 04",
        title: {
          en: "Pure CLI Competition Workflow & Zero-Cost Built-In References",
          zh: "純終端機比賽作答流與零消耗內置速查表"
        },
        duration: { en: "Daily Habit", zh: "常駐工作流" },
        objective: {
          en: "Keep challenge files, remote connections, personal logbooks, and tool references entirely inside one smooth terminal session.",
          zh: "將下載附件、連線目標、題目日誌與工具語法查詢全部收斂於終端機內完成，建立高效無切換的解題節奏。"
        },
        commands: [
          {
            caption: { en: "Standard CTF / Olympiad Competition Loop", zh: "正式競賽模式標準作答指令流" },
            code: "icoa ctf challenges        # Shortcut: ch (list challenges)\nicoa ctf open <id>         # Open challenge and bind context\nicoa files <id>            # Download attachments to ~/icoa-workspace/\nicoa connect <id>          # Connect to target (or append prompt for one-shot AI probe)\nicoa ctf submit <id> ICOA{...}  # Shortcut: flag"
          },
          {
            caption: { en: "38 Zero-Token Built-In Tool References (Memorize Before Exam)", zh: "零 Token 消耗的 38 個內置工具速查表（考場必備）" },
            code: "icoa ref                   # List all 38 topics\nicoa ref tshark            # Packet analysis syntax\nicoa ref pycrypto          # PyCryptodome snippets\nicoa ref volatility        # Memory forensics commands\nicoa ref z3                # Z3 solver patterns\nicoa ref r2                # radare2 static reversing"
          },
          {
            caption: { en: "Contestant Logbook (Auto-Tagged by Question During Exams)", zh: "參賽者日誌本（考試期間自動依題號標記，切題後不遺忘進度）" },
            code: "icoa note \"Q3 PCAP shows suspicious base32 DNS subdomain exfiltration\"\nicoa notes q3              # Filter logbook by question (alias: icoa logbook)"
          }
        ],
        tips: {
          en: [
            "Run a split `tmux` layout (`Ctrl+b %`): keep `icoa` on the left pane and your solver shell in `~/icoa-workspace/` on the right pane.",
            "Keep files on your native Linux filesystem (`~/icoa-workspace/`) rather than `/mnt/c/` or `/mnt/d/` for fast I/O and reliable file permissions."
          ],
          zh: [
            "建議於終端機開啟 `tmux` 左右雙窗格（`Ctrl+b %`）：左側常駐 `icoa` 主介面，右側停留於 `~/icoa-workspace/` 撰寫腳本與執行 `tshark`／`binwalk`／`objdump`。",
            "所有練習檔案與虛擬環境建議存放於 Linux 原生檔案系統（如 `~/icoa-workspace/`），避免置於 `/mnt/c/` 或 `/mnt/d/` 以維持最佳讀寫效能。"
          ]
        }
      },
      {
        id: "cli-s5",
        step: "STEP 05",
        idAnchor: "icoa-ai-discipline",
        title: {
          en: "AI Tiered Hint Quotas & Token Discipline in Practice",
          zh: "AI 分級提示配額與 Token 紀律實戰"
        },
        duration: { en: "Exam Critical", zh: "考場關鍵" },
        objective: {
          en: "Treat the shared AI model as a precision verification-script generator rather than an open-ended chat sink.",
          zh: "以最節省配額的方式運用共用 AI 模型，將其定位為「精準驗證腳本產生器」，而非消耗配額的對話窗口。"
        },
        commands: [
          {
            caption: { en: "ICOA Built-In Tiered Hint System (Always run `open <id>` first)", zh: "ICOA 內置三級提示配額（提問前先執行 `open <id>` 綁定題目）" },
            code: "icoa hint \"Direction check...\"    # Level A: General guidance (~50 uses)\nicoa hint-b \"Deep analysis...\"    # Level B: Deep dive (~10 uses)\nicoa hint-c \"Critical rescue...\"  # Level C: Critical assist (~2 uses, confirms first)\nicoa hint budget                  # Check remaining budget anytime\nicoa ai4ctf                       # Open interactive AI teammate session"
          },
          {
            caption: { en: "Proper CLI Pre-Filtering: Shrink Evidence to ~20 Lines Before Asking AI", zh: "正確預處理示範：先以 CLI 濃縮至 20 行關鍵證據，再向 AI 提問" },
            code: "# Bad: pasting 50,000 lines of access.log or an entire objdump\n# Good: summarize counts and extract the top 15 suspicious lines\nawk '{print $9}' access.log | sort | uniq -c | sort -nr\nrg -n 'select|union|flag|\\.\\.\\/' access.log | head -n 15"
          }
        ],
        tips: {
          en: [
            "Prompt template: \"[3-line artifact summary] + [hypotheses already ruled out] + Write a standalone Python 3.12 script to test hypothesis X and print intermediate values.\"",
            "Never spend AI quota asking for syntax already documented in `icoa ref <topic>` (e.g., `tshark`, `z3`, `pycrypto`, `volatility`)."
          ],
          zh: [
            "標準提問公式：「題目核心特徵（3 行摘要）＋ 已排除的假設 ＋ 請撰寫一段獨立的 Python 3.12 腳本驗證假設 X 並輸出中間值」。",
            "凡可透過 `icoa ref <topic>` 查詢的工具語法（如 `tshark`、`z3`、`pycrypto`、`volatility`），切勿浪費 AI 配額詢問。"
          ]
        }
      },
      {
        id: "cli-s6",
        step: "STEP 06",
        title: {
          en: "10-Minute Daily Multi-Domain CLI Mini-Drills",
          zh: "五大領域每日 10 分鐘 CLI 微練習（Mini-Drills）"
        },
        duration: { en: "Daily Warm-up", zh: "每日熱身" },
        objective: {
          en: "Validate muscle memory across all five tracks directly in the terminal without opening a browser.",
          zh: "不開啟瀏覽器，直接於終端機逐一驗證五大核心領域的基礎指令與腳本實作能力。"
        },
        commands: [
          {
            caption: { en: "Drill A (CLI Pipeline + Encoding): Decode Layered Base64 + Hex", zh: "Drill A（CLI 管道＋編碼）：十秒內解出多層 Base64 與 Hex" },
            code: "echo 'NDk0MzRmNDE3YjY3NmY2ZjY0NWY2MzZjNjk3ZA==' | base64 -d | xxd -r -p; echo"
          },
          {
            caption: { en: "Drill B (Crypto): One-Line Python RSA Modular Inverse Check", zh: "Drill B（密碼學）：單行 Python 驗證 RSA 模逆元與解密" },
            code: "python3 -c \"p,q,e=61,53,17; n=p*q; d=pow(e,-1,(p-1)*(q-1)); c=pow(42,e,n); print('decrypted:', pow(c,d,n))\""
          },
          {
            caption: { en: "Drill C (Reverse + Z3): Solve BitVec Constraints Automatically", zh: "Drill C（逆向＋Z3）：以 Z3 BitVec 自動求解位元約束" },
            code: "python3 -c \"from z3 import *; x,y=BitVec('x',8),BitVec('y',8); s=Solver(); s.add((x^0x37)==0x7e, x+y==0x8a); s.check(); m=s.model(); print(chr(m[x].as_long())+chr(m[y].as_long()))\""
          },
          {
            caption: { en: "Drill D (CTF4EAI Headless): Verify Deterministic Seed Replay in Gymnasium", zh: "Drill D（具身 AI 無介面模擬）：固定 Seed 驗證 Gymnasium 重現性" },
            code: "python3 -c \"import gymnasium as gym; e=gym.make('CartPole-v1'); o1,_=e.reset(seed=2027); o2,_=e.reset(seed=2027); print('deterministic:', (o1==o2).all(), o1)\""
          }
        ],
        tips: {
          en: [
            "If Drill D reports `gymnasium` is missing, run `pip install gymnasium` to start local Classic Control experiments (CartPole, Pendulum, LunarLander).",
            "Full printable guides are maintained in the repository under `docs/icoa-cli-guide.md` (EN) and `docs/icoa-cli-guide.zh-Hant.md` (繁體中文)."
          ],
          zh: [
            "若 Drill D 提示尚未安裝 `gymnasium`，執行 `pip install gymnasium` 即可在本地練習經典控制環境（CartPole、Pendulum、LunarLander）。",
            "完整可離線閱讀與列印的獨立講義已收錄於倉庫內的 `docs/icoa-cli-guide.zh-Hant.md`（繁體中文）與 `docs/icoa-cli-guide.md`（英文）。"
          ]
        }
      }
    ]
  },

  /* =====================================================================
   * Practice Platforms Directory
   * ===================================================================== */
  platforms: [
    {
      id: "plat-icoa",
      name: "ICOA Official Platform & CLI",
      domains: ["prereq", "ctf4ai", "ctf4eai"],
      tier: { en: "Official Required", zh: "官方必備" },
      cost: { en: "Free Demos", zh: "免費示範" },
      summary: {
        en: "The official platform used for the Macau selection exam, featuring built-in exam demo, ctf4ai, demo2, demo3, MuJoCo simulation, and 38 zero-cost CLI references.",
        zh: "官方比賽與澳門區選拔唯一作答介面；內建 exam demo、ctf4ai、demo2、demo3、MuJoCo 模擬與 38 個零消耗工具速查表。"
      },
      recommended: {
        en: "Run `icoa doctor` → `icoa setup` → clear `exam demo`, `ctf4ai`, `demo2`, and `demo3` in sequence.",
        zh: "依序完成 `icoa doctor` → `icoa setup` → 逐一通關 `exam demo`、`ctf4ai`、`demo2` 與 `demo3`。"
      },
      links: [
        { label: { en: "ICOA Official Site", zh: "ICOA 官方主頁" }, url: "https://icoa-official.org/" },
        { label: { en: "Macao Computer Society", zh: "澳門電腦學會 MCS" }, url: "https://www.mcs.mo/" }
      ]
    },
    {
      id: "plat-picoctf",
      name: "picoCTF (CyLab Security Academy)",
      domains: ["prereq", "crypto", "forensics", "reverse"],
      tier: { en: "Tier 1 Baseline", zh: "Tier 1 保底" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "Carnegie Mellon University's year-round CTF training gym — officially transitioned from play.picoctf.org into CyLab Security Academy (cylabacademy.org; existing picoCTF accounts still work). Ideal warm-up for General Skills, Crypto, Forensics, and Reverse.",
        zh: "卡內基美隆大學（CMU）全年開放的 CTF 練習題庫，原 play.picoctf.org 已正式整合遷移至 CyLab Security Academy（cylabacademy.org，既有 picoCTF 帳號仍可直接登入），極適合作為基礎指令、密碼學、數碼取證與逆向工程入門熱身平台。"
      },
      recommended: {
        en: "Start with General Skills → Forensics fundamentals → introductory Reverse Engineering and Cryptography.",
        zh: "優先完成 General Skills → Forensics 基礎題 → Reverse Engineering 與 Cryptography 入門題。"
      },
      links: [
        { label: { en: "Challenge Library (Lab)", zh: "題庫實驗室（Library）" }, url: "https://learn.cylabacademy.org/library" },
        { label: { en: "Playlists", zh: "主題練習清單（Playlists）" }, url: "https://learn.cylabacademy.org/playlists" },
        { label: { en: "CyLab Academy Portal", zh: "官方入口網站" }, url: "https://cylabacademy.org/" }
      ]
    },
    {
      id: "plat-cryptohack",
      name: "CryptoHack",
      domains: ["crypto"],
      tier: { en: "Tier 1 + Tier 2", zh: "Tier 1 + Tier 2" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "The gold-standard interactive cryptography platform where every challenge is solved with Python scripts — a direct match for ICOA CLI competition style.",
        zh: "公認最優質的互動式密碼學練習平台，全面以 Python 編程解題，與 ICOA 純終端機自動化競賽風格高度契合。"
      },
      recommended: {
        en: "Tier 1: Intro → General → Modular → RSA → AES. Tier 2: Diffie-Hellman → ECC → Lattices & CTF Archive.",
        zh: "Tier 1 必過：Intro → General → Modular → RSA → AES；Tier 2 拔高：Diffie-Hellman → ECC → Lattices 與 CTF Archive。"
      },
      links: [
        { label: { en: "Courses", zh: "課程總覽" }, url: "https://cryptohack.org/courses/" },
        { label: { en: "General", zh: "General" }, url: "https://cryptohack.org/challenges/general/" },
        { label: { en: "Modular", zh: "Modular" }, url: "https://cryptohack.org/challenges/maths/" },
        { label: { en: "RSA", zh: "RSA" }, url: "https://cryptohack.org/challenges/rsa/" },
        { label: { en: "AES", zh: "AES" }, url: "https://cryptohack.org/challenges/aes/" },
        { label: { en: "Diffie-Hellman", zh: "Diffie-Hellman" }, url: "https://cryptohack.org/challenges/diffie-hellman/" },
        { label: { en: "ECC", zh: "ECC" }, url: "https://cryptohack.org/challenges/ecc/" },
        { label: { en: "CTF Archive", zh: "CTF Archive" }, url: "https://cryptohack.org/challenges/ctf-archive/" }
      ]
    },
    {
      id: "plat-rootme",
      name: "Root-Me",
      domains: ["forensics", "reverse"],
      tier: { en: "Tier 1 + Tier 2", zh: "Tier 1 + Tier 2" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "Long-standing security challenge range with rigorous, well-graded Forensics and Cracking (static reverse engineering) tracks.",
        zh: "經典歐洲資訊安全實戰靶場，Forensics 與 Cracking（靜態逆向）分類題目紮實且難度階梯分明。"
      },
      recommended: {
        en: "Progress from beginner to intermediate Forensics (PCAP/logs), and use Cracking for Tier 2 static reversing & Z3.",
        zh: "Forensics 由入門練習至中階封包與日誌題；Cracking 作為 Tier 2 靜態逆向與 Z3 約束求解實戰場。"
      },
      links: [
        { label: { en: "Forensics Track", zh: "Forensics 題庫" }, url: "https://www.root-me.org/en/Challenges/Forensic/" },
        { label: { en: "Cracking Track", zh: "Cracking 逆向題庫" }, url: "https://www.root-me.org/en/Challenges/Cracking/" }
      ]
    },
    {
      id: "plat-pwncollege",
      name: "pwn.college",
      domains: ["prereq", "reverse"],
      tier: { en: "Tier 1 Baseline", zh: "Tier 1 保底" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "Arizona State University's structured cybersecurity dojo offering crisp Linux CLI and Reverse Engineering modules (focus on reversing; skip Pwn exploitation).",
        zh: "亞利桑那州立大學（ASU）系統安全教學道場，提供高度系統化的 Linux CLI 與 Reverse Engineering 基礎章節（僅專攻逆向，無須練習 Pwn 利用）。"
      },
      recommended: {
        en: "Complete the foundational Reverse Engineering levels inside Program Security using CLI disassemblers.",
        zh: "專攻 Program Security 中的 Reverse Engineering 基礎關卡，熟練純 CLI 閱讀組合語言。"
      },
      links: [
        { label: { en: "Reverse Engineering Lab", zh: "逆向工程模組實驗" }, url: "https://pwn.college/program-security/reverse-engineering" },
        { label: { en: "Linux Luminarium Lab", zh: "Linux 終端機道場" }, url: "https://pwn.college/linux-luminarium/" }
      ]
    },
    {
      id: "plat-crackmes",
      name: "crackmes.one",
      domains: ["reverse"],
      tier: { en: "Tier 2 Advanced", zh: "Tier 2 拔高" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "Offline binary reverse-engineering archive filterable by OS (Unix/Linux) and difficulty (1–6) — ideal for Z3 constraint solving and gdb inspection.",
        zh: "純離線可執行檔逆向題庫，可按平台（Unix/Linux）與難度（1–6）篩選，極適合練習 Z3 約束求解與 gdb 動態輔助。"
      },
      recommended: {
        en: "Filter for Unix/Linux + C/C++ + Difficulty 1–2 and solve with objdump, radare2, and Z3.",
        zh: "篩選 Unix/Linux、C/C++ 與難度 1–2 的題目，搭配 objdump、radare2 與 Z3 撰寫還原腳本。"
      },
      links: [
        { label: { en: "Browse crackmes.one", zh: "瀏覽 crackmes.one 題庫" }, url: "https://crackmes.one/search" }
      ]
    },
    {
      id: "plat-cyberdefenders",
      name: "CyberDefenders",
      domains: ["forensics"],
      tier: { en: "Tier 2 Advanced", zh: "Tier 2 拔高" },
      cost: { en: "Free Labs Available", zh: "提供免費實驗" },
      summary: {
        en: "Dedicated blue-team DFIR range covering Volatility 3 memory forensics, network intrusion PCAPs, and incident timeline reconstruction.",
        zh: "藍隊數碼取證（DFIR）專項實驗室，涵蓋 Volatility 3 記憶體取證、網路入侵封包追蹤與事件時間線重組。"
      },
      recommended: {
        en: "Filter for Free Labs and focus on Memory Forensics, PCAP analysis, and Threat Hunting scenarios.",
        zh: "篩選免費實驗（Free Labs），重點練習記憶體取證、PCAP 分析與藍隊入侵調查場景。"
      },
      links: [
        { label: { en: "Blue Team CTF Labs", zh: "藍隊 CTF 實驗室" }, url: "https://cyberdefenders.org/blueteam-ctf-challenges/" }
      ]
    },
    {
      id: "plat-htb-sherlocks",
      name: "Hack The Box — Sherlocks",
      domains: ["forensics"],
      tier: { en: "Tier 2 Advanced", zh: "Tier 2 拔高" },
      cost: { en: "Free Active Labs", zh: "Active 免費" },
      summary: {
        en: "Realistic blue-team defensive investigation scenarios focused on log triage, memory artifacts, and IOC correlation.",
        zh: "HTB 旗下純藍隊取證調查場景，貼近真實入侵日誌、記憶體證據與 IOC 關聯分析，極具實戰價值。"
      },
      recommended: {
        en: "Start with Very Easy / Easy Active Sherlocks to sharpen structured timeline and IOC analysis.",
        zh: "從 Very Easy／Easy 級別的 Active Sherlocks 入手，強化結構化時間線與 IOC 交叉比對能力。"
      },
      links: [
        { label: { en: "HTB Sherlocks", zh: "HTB Sherlocks" }, url: "https://app.hackthebox.com/sherlocks" }
      ]
    },
    {
      id: "plat-gandalf",
      name: "Lakera Gandalf",
      domains: ["ctf4ai"],
      tier: { en: "Tier 1 Baseline", zh: "Tier 1 保底" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "The classic progressive Prompt Injection game introducing layered input guardrails and output filters across escalating defense levels.",
        zh: "經典的分級 Prompt Injection 闖關遊戲，逐關加入輸入過濾與輸出審核機制，協助迅速掌握防禦邊界邏輯。"
      },
      recommended: {
        en: "Clear every primary level and classify what blocked each attempt (Input Guardrail vs. Output Filter).",
        zh: "獨立通關所有主要關卡，並歸納每一關遭到攔截的具體層級（輸入過濾或輸出審核）。"
      },
      links: [
        { label: { en: "Play Lakera Gandalf", zh: "進入 Lakera Gandalf" }, url: "https://gandalf.lakera.ai/" }
      ]
    },
    {
      id: "plat-crucible",
      name: "Dreadnode Crucible",
      domains: ["ctf4ai"],
      tier: { en: "Tier 1 + Tier 2", zh: "Tier 1 + Tier 2" },
      cost: { en: "Free Challenges", zh: "免費挑戰" },
      summary: {
        en: "Premier AI security CTF range covering LLM prompt injection, automated Python API probing, adversarial ML, data poisoning, and model auditing.",
        zh: "專為 AI 安全 CTF 打造的實戰平台，完整涵蓋 LLM 提示詞注入、Python API 自動化探測、對抗樣本、資料投毒與模型稽核。"
      },
      recommended: {
        en: "Tier 1: solve 2–3 LLM injection and 2–3 Python API/ML tasks. Tier 2: advance to adversarial ML and poisoning.",
        zh: "Tier 1 先各完成 2–3 題 LLM 注入與 Python API／基礎 ML 題；Tier 2 進攻對抗樣本與模型稽核題。"
      },
      links: [
        { label: { en: "Open Dreadnode Crucible", zh: "進入 Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" }
      ]
    },
    {
      id: "plat-hackaprompt",
      name: "HackAPrompt / OWASP GenAI / MITRE ATLAS",
      domains: ["ctf4ai"],
      tier: { en: "Tier 2 Advanced", zh: "Tier 2 拔高" },
      cost: { en: "Free", zh: "完全免費" },
      summary: {
        en: "AI red-teaming competition archive paired with the two authoritative threat taxonomies for LLM, Agent, and adversarial ML vulnerabilities.",
        zh: "AI 紅隊競賽題庫結合兩大權威威脅知識架構，協助建立系統化的 LLM、Agent 工具越權與傳統機器學習安全視角。"
      },
      recommended: {
        en: "Study the OWASP LLM Top 10 and MITRE ATLAS matrix to systematically cover Agent tool abuse and poisoning.",
        zh: "研讀 OWASP LLM Top 10 與 MITRE ATLAS 攻擊矩陣，補齊 Agent 安全與資料投毒分類思維。"
      },
      links: [
        { label: { en: "HackAPrompt", zh: "HackAPrompt" }, url: "https://www.hackaprompt.com/" },
        { label: { en: "OWASP LLM Top 10", zh: "OWASP LLM Top 10" }, url: "https://genai.owasp.org/llm-top-10/" },
        { label: { en: "MITRE ATLAS", zh: "MITRE ATLAS" }, url: "https://atlas.mitre.org/" }
      ]
    },
    {
      id: "plat-gymnasium",
      name: "Farama Gymnasium / MuJoCo / PyBullet",
      domains: ["ctf4eai"],
      tier: { en: "Tier 1 + Tier 2", zh: "Tier 1 + Tier 2" },
      cost: { en: "Open Source", zh: "開源免費" },
      summary: {
        en: "Core physics-simulation stack for Embodied AI security — practice headless seed control and fuzzing on Gymnasium before stress-testing MuJoCo/PyBullet policies.",
        zh: "具身 AI 物理模擬核心框架：先於本地無 GUI 模式熟悉 Gymnasium 經典控制環境，再進階至 MuJoCo／PyBullet 策略邊界壓力測試。"
      },
      recommended: {
        en: "Practice seed pinning and observation fuzzing on CartPole / Pendulum, then pair with `icoa mujoco setup`.",
        zh: "先以 CartPole／Pendulum 熟練 Seed 固定與參數擾動，再搭配 `icoa mujoco setup` 進行真實機械人策略壓測。"
      },
      links: [
        { label: { en: "Gymnasium Classic Control", zh: "Gymnasium 經典控制環境" }, url: "https://gymnasium.farama.org/environments/classic_control/" },
        { label: { en: "Gymnasium MuJoCo Envs", zh: "Gymnasium MuJoCo 環境" }, url: "https://gymnasium.farama.org/environments/mujoco/" },
        { label: { en: "MuJoCo", zh: "MuJoCo 官網" }, url: "https://mujoco.org/" },
        { label: { en: "PyBullet", zh: "PyBullet 官網" }, url: "https://pybullet.org/" }
      ]
    },
    {
      id: "plat-docs",
      name: "Core Libraries & CLI Tool Manuals",
      domains: ["prereq", "crypto", "forensics", "reverse"],
      tier: { en: "Reference Docs", zh: "工具參考" },
      cost: { en: "Free Docs", zh: "免費文件" },
      summary: {
        en: "Official documentation for the core libraries and CLI tools — cross-reference with `icoa ref <topic>` so you never guess syntax under time pressure.",
        zh: "核心套件與命令列工具官方手冊；平日練習時建議同步對照 `icoa ref <topic>` 記憶常用參數，臨場無須憑猜測撰寫。"
      },
      recommended: {
        en: "Write and run at least one minimal working script for every core library before selection day.",
        zh: "考前務必為每項核心工具與套件親手撰寫並執行過至少一份最小可用範本（Minimal Working Script）。"
      },
      links: [
        { label: { en: "PyCryptodome", zh: "PyCryptodome" }, url: "https://www.pycryptodome.org/" },
        { label: { en: "Pwntools", zh: "Pwntools" }, url: "https://docs.pwntools.com/en/latest/" },
        { label: { en: "Z3 API", zh: "Z3 API" }, url: "https://z3prover.github.io/api/html/index.html" },
        { label: { en: "tshark Manual", zh: "tshark 手冊" }, url: "https://www.wireshark.org/docs/man-pages/tshark.html" },
        { label: { en: "Volatility 3", zh: "Volatility 3" }, url: "https://volatility3.readthedocs.io/en/stable/" }
      ]
    }
  ],

  /* =====================================================================
   * LAYER 03: 6-Point Breadth Readiness Self-Check
   * ===================================================================== */
  readinessChecks: [
    {
      id: "ready-1",
      code: "CHECK 01",
      domainLabel: { en: "Prerequisites", zh: "前置環境" },
      title: { en: "Zero Platform Friction", zh: "平台零摩擦" },
      criteria: {
        en: "Completed ICOA CLI free demos (exam demo / ctf4ai / demo2) purely in the terminal; writing scripts and using AI hints cause zero workflow friction.",
        zh: "在純終端機環境下順利完成 ICOA CLI 免費示範關卡（exam demo / ctf4ai / demo2），撰寫腳本與調用 AI 皆不會因操作問題受阻。"
      },
      verifyCmd: "icoa doctor && icoa exam demo",
      actionLink: { label: { en: "Open ICOA CLI Guide", zh: "開啟 ICOA CLI 練習教學" }, url: "#icoa-cli-lab" }
    },
    {
      id: "ready-2",
      code: "CHECK 02",
      domainLabel: { en: "Cryptography", zh: "密碼學" },
      title: { en: "Zero Blank Scores in Crypto", zh: "密碼學不交白卷" },
      criteria: {
        en: "Able to solve CryptoHack General, Modular Arithmetic, and foundational RSA / AES challenges independently in Python.",
        zh: "能獨立以 Python 解出 CryptoHack 的 General、Modular Arithmetic 及基礎 RSA／AES 關卡。"
      },
      verifyCmd: "CryptoHack: General + Maths + RSA + AES",
      actionLink: { label: { en: "Go to CryptoHack", zh: "前往 CryptoHack" }, url: "https://cryptohack.org/courses/" }
    },
    {
      id: "ready-3",
      code: "CHECK 03",
      domainLabel: { en: "Digital Forensics", zh: "數碼取證" },
      title: { en: "Repeatable Forensics SOP", zh: "數碼取證具備標準流程" },
      criteria: {
        en: "Given an unfamiliar file or PCAP, able to complete initial triage within 10 minutes using only file, binwalk, xxd, and tshark — without Wireshark GUI.",
        zh: "取得陌生檔案或 PCAP 封包時，不依賴 Wireshark 圖形介面，純以 file、binwalk、xxd、tshark 於 10 分鐘內完成初步拆解。"
      },
      verifyCmd: "file / xxd / binwalk -e / tshark --export-objects",
      actionLink: { label: { en: "Go to Root-Me Forensics", zh: "前往 Root-Me 數碼取證" }, url: "https://www.root-me.org/en/Challenges/Forensic/" }
    },
    {
      id: "ready-4",
      code: "CHECK 04",
      domainLabel: { en: "Static Reverse", zh: "離線逆向" },
      title: { en: "Static Logic Comprehension", zh: "逆向可判讀核心邏輯" },
      criteria: {
        en: "Given a simple ELF or .pyc, able to locate the core validation logic with CLI tools (strings / readelf / objdump / r2 / dis) without getting stuck for lack of GUI.",
        zh: "面對簡易 ELF 執行檔或 .pyc 位元組碼，能以 CLI 工具（strings／readelf／objdump／r2／dis）定位核心判斷邏輯，不會因無圖形介面而無從下手。"
      },
      verifyCmd: "objdump -d -M intel ./chall | sed -n '/<main>:/,/^$/p'",
      actionLink: { label: { en: "Go to pwn.college Reverse Lab", zh: "前往 pwn.college 逆向實驗" }, url: "https://pwn.college/program-security/reverse-engineering" }
    },
    {
      id: "ready-5",
      code: "CHECK 05",
      domainLabel: { en: "CTF4AI", zh: "AI 系統安全" },
      title: { en: "Dual-Track AI Security Readiness", zh: "AI 安全雙軌並進" },
      criteria: {
        en: "Cleared Lakera Gandalf's primary levels and completed at least 2–3 LLM injection tasks plus 2–3 Python API / ML tasks on Dreadnode Crucible.",
        zh: "通關 Lakera Gandalf 主要關卡，並於 Dreadnode Crucible 完成至少各 2–3 題「LLM 注入類」與「Python API／機器學習類」題目。"
      },
      verifyCmd: "Gandalf Core + Crucible LLM ×2-3 + ML/API ×2-3",
      actionLink: { label: { en: "Go to Dreadnode Crucible", zh: "前往 Dreadnode Crucible" }, url: "https://crucible.dreadnode.io/" }
    },
    {
      id: "ready-6",
      code: "CHECK 06",
      domainLabel: { en: "CTF4EAI", zh: "具身 AI 安全" },
      title: { en: "Reproducible Simulation Testing", zh: "模擬環境可穩定重現" },
      criteria: {
        en: "Able to pin random seeds, run batch headless simulation sweeps in Python, and export any failure-triggering input as a reproducible replay script.",
        zh: "能以 Python 在無圖形介面的模擬環境中固定 Seed 執行批次測試，並將觸發異常的輸入輸出為可穩定重現的腳本。"
      },
      verifyCmd: "env.reset(seed=...) + Headless Fuzzing + Reproducible Script",
      actionLink: { label: { en: "Go to Gymnasium Classic Control", zh: "前往 Gymnasium 經典控制環境" }, url: "https://gymnasium.farama.org/environments/classic_control/" }
    }
  ],

  /* =====================================================================
   * LAYER 04: Pre-Selection Strategy Notes
   * ===================================================================== */
  strategyNotes: {
    webPwnNote: {
      badge: { en: "FORMAT STRATEGY", zh: "賽制動態策略" },
      title: {
        en: "Web & Pwn Trade-Off (Track Official Macau Regulations)",
        zh: "關於 Web 與 Pwn 的取捨（密切留意澳門區章程）"
      },
      body: {
        en: "ICOA 2027 International has explicitly removed Web and Pwn, while the Macao Computer Society has not yet published the formal 2027 Macau selection syllabus. Focus first on completing Tier 1 breadth across all five core modules above; once Macau confirms full alignment with the 2027 format, transition directly into Tier 2 depth.",
        zh: "ICOA 2027 國際賽已明確移除 Web 與 Pwn，惟澳門電腦學會尚未公佈 2027 年澳門區選拔賽正式章程。建議現階段全力先完成上述五大模組的 Tier 1 廣度保底；待澳門選拔章程公佈並確認完全對齊 2027 新賽制後，直接轉入 Tier 2 拔高階段。"
      },
      fallbackTip: {
        en: "If the regional selection retains a few basic Web tasks, simply review pure-CLI `curl` for HTTP headers, cookies, and elementary injection right before the exam — no deep Web grinding needed.",
        zh: "若澳門區選拔保留少量基礎 Web 題目，僅須於考前針對純 CLI `curl` 處理 HTTP 標頭、Cookie 與基礎注入進行短期補強即可，無須投入過多時間鑽研高階 Web。"
      },
      fallbackCmd: "curl -i -s -c cookies.txt -b cookies.txt -H 'User-Agent: ...' http://target/path",
      watchLink: {
        label: { en: "Check Macao Computer Society (mcs.mo) Announcements", zh: "追蹤澳門電腦學會（mcs.mo）最新章程" },
        url: "https://www.mcs.mo/"
      }
    },
    examRules: {
      badge: { en: "EXAM TIME ALLOCATION", zh: "考場時間分配" },
      title: {
        en: "Selection Exam Iron Rules (Turning Breadth into Score)",
        zh: "選拔賽場作答鐵律（廣度變現技巧）"
      },
      phases: [
        {
          phase: { en: "First 0–20 min", zh: "開賽首 15–20 分鐘" },
          name: { en: "Full-Paper Triage Scan", zh: "全域快速掃題" },
          detail: {
            en: "Scan every challenge first with `exam q` or `icoa ctf challenges` before committing deeply to question 1.",
            zh: "先以 `exam q` 或 `icoa ctf challenges` 快速瀏覽全部題目，切勿尚未看完全卷便在第一題耗盡時間。"
          }
        },
        {
          phase: { en: "Three-Bucket Sort", zh: "三堆分流法" },
          name: { en: "Immediate Path → Experimental Probe → Unclear", zh: "一眼見思路 → 需實驗試探 → 暫無頭緒" },
          detail: {
            en: "Clear Bucket 1 first to lock in baseline points, then tackle Bucket 2; defer Bucket 3 cleanly with `exam mark <n>`.",
            zh: "優先完成第一堆以穩固基礎分數，再攻克第二堆中等難度題目；第三堆以 `exam mark <n>` 標記押後處理。"
          }
        },
        {
          phase: { en: "25–30 min Stop-Loss", zh: "25–30 分鐘止損線" },
          name: { en: "Switch Immediately on Zero Progress", zh: "無實質進展立即轉題" },
          detail: {
            en: "If 25–30 minutes pass on one question with no concrete progress (even after reframing your AI prompt), log findings with `icoa note` and switch immediately to protect both time and AI tokens.",
            zh: "若單一題目連續 25–30 分鐘毫無實質進展（包含調整 AI 提問角度後仍無突破），應立即使用 `icoa note` 記錄現況並切換題目，將時間與 AI Token 保留給最有把握得分的模組。"
          }
        }
      ]
    }
  }
};
