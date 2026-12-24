/**
 * ICOA 2027 澳門選拔備賽知識點與練習平台資料庫
 * 單一資料來源（Single Source of Truth）：可直接編輯此檔更新知識點、連結與練習流程。
 */
window.ICOA_DATA = {
  meta: {
    title: "ICOA 2027 澳門選拔備賽導航",
    subtitle: "知識點地圖 × 練習平台直達 × WSL Ubuntu ICOA CLI 實戰教學",
    repoUrl: "https://github.com/JackHons/icoa-training-guide",
    pagesUrl: "https://jackhons.github.io/icoa-training-guide/",
    organizer: "澳門電腦學會（MCS）",
    organizerUrl: "https://www.mcs.mo/",
    officialUrl: "https://icoa-official.org/",
    strategyMotto: "先拓寬知識廣度、消滅零分盲區，再按需拔高深度",
    contextNote:
      "選拔賽由澳門電腦學會透過官方 ICOA 命令列平台舉行，採伺服器端自動評分與限時多領域計分制（每隊最多 4 名中學生，視規程或設第二隊；2026 年澳門共派出 8 名代表）。在有限時間內，每個領域穩拿基礎與中等題分數，遠比死磕單一難題而令其他範疇交白卷更易出線。",
    cliVersionTested: "ICOA CLI v2.19.720 (WSL Ubuntu)"
  },

  /* =====================================================================
   * 第一層：前置硬門檻（所有領域的共通底層）
   * ===================================================================== */
  prerequisites: [
    {
      id: "pre-cli",
      code: "P1",
      title: "純終端機（CLI）操作與環境熟練度",
      summary: "無瀏覽器、無 GUI 條件下流暢讀題、寫腳本、測試、查速查表與提交 Flag。",
      points: [
        {
          id: "pre-cli-1",
          text: "跑通 WSL Ubuntu 官方 ICOA CLI 免費 Demo（exam demo / ctf4ai / demo2 / demo3）",
          tags: ["icoa doctor", "icoa exam demo", "icoa ctf4ai", "icoa demo2"],
          links: [
            { label: "ICOA 官方網站", url: "https://icoa-official.org/", kind: "official" },
            { label: "WSL 實戰教學 ↓", url: "#wsl-lab", kind: "internal" }
          ]
        },
        {
          id: "pre-cli-2",
          text: "熟練 Linux 文字處理與二進制排查管道指令",
          tags: ["grep / rg", "awk", "sed", "cut", "sort", "uniq", "jq", "xxd", "base64", "find", "file", "strings"],
          links: [
            { label: "picoCTF General Skills", url: "https://play.picoctf.org/practice", kind: "practice" },
            { label: "pwn.college Linux 基礎", url: "https://pwn.college/", kind: "practice" }
          ]
        }
      ],
      quickCommand: "icoa doctor && icoa ref linux && icoa ref bash"
    },
    {
      id: "pre-python",
      code: "P2",
      title: "Python 自動化腳本能力",
      summary: "不依賴手動計算或網頁工具，快速處理位元組、大整數、檔案 I/O、正則與 API 請求。",
      points: [
        {
          id: "pre-py-1",
          text: "熟練 bytes / bytearray、大整數運算、檔案讀寫、re 正則與 requests API 自動化",
          tags: ["bytes", "int.from_bytes", "re", "requests", "struct"],
          links: [
            { label: "CryptoHack General", url: "https://cryptohack.org/challenges/general/", kind: "practice" },
            { label: "ICOA 內置 ref python", url: "#wsl-lab", kind: "internal" }
          ]
        },
        {
          id: "pre-py-2",
          text: "預先裝好並熟習五大核心備賽套件",
          tags: ["pycryptodome", "gmpy2", "pwntools", "numpy", "z3-solver"],
          links: [
            { label: "PyCryptodome 文件", url: "https://www.pycryptodome.org/", kind: "doc" },
            { label: "Pwntools 文件", url: "https://docs.pwntools.com/en/latest/", kind: "doc" },
            { label: "Z3 Solver API", url: "https://z3prover.github.io/api/html/index.html", kind: "doc" }
          ]
        }
      ],
      quickCommand: "pip install pycryptodome gmpy2 pwntools numpy z3-solver requests"
    },
    {
      id: "pre-ai",
      code: "P3",
      title: "AI 協作與 Token 紀律",
      summary: "所有參賽者共用 AI 模型且有配額限制，嚴禁直接貼上幾萬行 Raw Log 或整份反組譯。",
      points: [
        {
          id: "pre-ai-1",
          text: "固定三步流：CLI 預處理縮窄範圍 → 精準提問要 AI 寫驗證腳本 → 本地跑腳本核對結果",
          tags: ["rg / head 縮窄", "精準提問", "腳本驗證", "拒絕貼 Raw Log"],
          links: [
            { label: "AI Token 紀律詳解 ↓", url: "#wsl-ai-discipline", kind: "internal" }
          ]
        },
        {
          id: "pre-ai-2",
          text: "善用 ICOA 內置零消耗 ref <topic> 與分級 Hint（Level A 50 次 / B 10 次 / C 2 次）",
          tags: ["icoa ref <topic>", "hint", "hint-b", "hint-c", "hint budget"],
          links: [
            { label: "WSL Hint 策略教學 ↓", url: "#wsl-ai-discipline", kind: "internal" }
          ]
        }
      ],
      quickCommand: "icoa ref hint && icoa ref icoa"
    }
  ],

  /* =====================================================================
   * 第二層：五大核心知識廣度地圖（Tier 1 保底必過 + Tier 2 拔高拉分）
   * ===================================================================== */
  domains: [
    {
      id: "crypto",
      number: "01",
      name: "Cryptography",
      zhName: "密碼學",
      accent: "amber",
      goal: "睇到密文同加密腳本，3 分鐘內認出對應體系同常見破口。",
      tier1Path: [
        { label: "picoCTF (picoGym) 熱身", url: "https://play.picoctf.org/practice" },
        { label: "CryptoHack Intro", url: "https://cryptohack.org/courses/intro/" },
        { label: "CryptoHack General", url: "https://cryptohack.org/challenges/general/" },
        { label: "Modular Arithmetic", url: "https://cryptohack.org/courses/modular/" },
        { label: "RSA", url: "https://cryptohack.org/challenges/rsa/" },
        { label: "AES", url: "https://cryptohack.org/challenges/aes/" }
      ],
      tier2Path: [
        { label: "Diffie-Hellman", url: "https://cryptohack.org/challenges/diffie-hellman/" },
        { label: "Elliptic Curves", url: "https://cryptohack.org/challenges/ecc/" },
        { label: "CryptoHack Lattices & Courses", url: "https://cryptohack.org/courses/" },
        { label: "CTF Archive", url: "https://cryptohack.org/challenges/ctf-archive/" }
      ],
      cheatsheet: [
        { label: "大整數 ↔ Bytes", cmd: "from Crypto.Util.number import long_to_bytes, bytes_to_long" },
        { label: "模逆元 / 快速冪", cmd: "pow(e, -1, phi); pow(c, d, n)" },
        { label: "Wiener / 連分數或整數開方", cmd: "import gmpy2; root, exact = gmpy2.iroot(c, e)" },
        { label: "ICOA 內置速查", cmd: "icoa ref pycrypto" }
      ],
      tier1: [
        {
          id: "crypto-t1-1",
          title: "編碼轉換（ASCII / Hex / Base64 / BigInt / Bytes）",
          detail: "無障礙互轉 bytes.fromhex、base64.b64decode、long_to_bytes / bytes_to_long，唔依賴 CyberChef 網頁。",
          keywords: ["ASCII", "Hex", "Base64", "BigInt", "Bytes"],
          links: [
            { label: "CryptoHack Intro", url: "https://cryptohack.org/courses/intro/" },
            { label: "CryptoHack General", url: "https://cryptohack.org/challenges/general/" },
            { label: "picoGym Crypto", url: "https://play.picoctf.org/practice" }
          ]
        },
        {
          id: "crypto-t1-2",
          title: "XOR 運算性質（單字節／重複金鑰 XOR 破解）",
          detail: "熟記自反性 A⊕B⊕B=A、已知明文頭（如 ICOA{ / crypto{）反推金鑰、單字節爆破與字頻評分。",
          keywords: ["Single-byte XOR", "Repeating-key XOR", "Crib-dragging", "pwn.xor"],
          links: [
            { label: "CryptoHack General (XOR)", url: "https://cryptohack.org/challenges/general/" },
            { label: "picoGym Crypto", url: "https://play.picoctf.org/practice" }
          ]
        },
        {
          id: "crypto-t1-3",
          title: "基礎數論（GCD、擴展歐幾里得、模逆元、費馬小定理、CRT）",
          detail: "用 math.gcd / egcd / pow(a, -1, m) 與中國剩餘定理（CRT）快速解同餘方程組。",
          keywords: ["GCD", "Extended Euclidean", "Modular Inverse", "Fermat's Little Theorem", "CRT"],
          links: [
            { label: "CryptoHack Modular Course", url: "https://cryptohack.org/courses/modular/" },
            { label: "CryptoHack Maths", url: "https://cryptohack.org/challenges/maths/" }
          ]
        },
        {
          id: "crypto-t1-4",
          title: "RSA 經典弱點（小 e、相近質數 Fermat、共模攻擊、低解密指數 Wiener）",
          detail: "見到 RSA 腳本先掃 5 件事：e 係咪細到 m^e < n、p 與 q 係咪太近、有無共用 n（共模）或 gcd(n1,n2)>1、d 係咪過細（Wiener）。",
          keywords: ["Small e", "Fermat Factorization", "Common Modulus", "Wiener Attack", "Shared Prime GCD"],
          links: [
            { label: "CryptoHack RSA", url: "https://cryptohack.org/challenges/rsa/" },
            { label: "CryptoHack Public-Key", url: "https://cryptohack.org/courses/public-key/" }
          ]
        },
        {
          id: "crypto-t1-5",
          title: "對稱加密分組模式弱點（AES ECB 識別與 Oracle、CBC 位元翻轉、CTR/串流金鑰重用）",
          detail: "識別 16-byte 重複密文塊（ECB）、逐字節 ECB Oracle 爆破、CBC IV/前塊 XOR 翻轉篡改明文、CTR/Nonce 重用等同 XOR。",
          keywords: ["AES ECB", "ECB Oracle", "CBC Bit-Flipping", "CTR Nonce Reuse"],
          links: [
            { label: "CryptoHack AES", url: "https://cryptohack.org/challenges/aes/" },
            { label: "CryptoHack Symmetric", url: "https://cryptohack.org/courses/symmetric/" }
          ]
        }
      ],
      tier2: [
        {
          id: "crypto-t2-1",
          title: "Diffie-Hellman（小群組攻擊、Pohlig-Hellman、中間人參數篡改）",
          detail: "檢查質數 p-1 係咪光滑（Smooth）、生成元 g 階數、或惡意注入 g=1 / p-1 令共享密鑰可預測。",
          keywords: ["Small Subgroup", "Pohlig-Hellman", "MITM Parameter Injection"],
          links: [
            { label: "CryptoHack Diffie-Hellman", url: "https://cryptohack.org/challenges/diffie-hellman/" }
          ]
        },
        {
          id: "crypto-t2-2",
          title: "橢圓曲線密碼（ECC 基礎與弱曲線攻擊）",
          detail: "掌握點加與標量乘法，識別異常曲線（Smart's Attack，#E = p）、光滑階（Pohlig-Hellman）與 Invalid Curve。",
          keywords: ["ECC Point Arithmetic", "Smart's Attack", "Invalid Curve", "ECDSA Nonce Reuse"],
          links: [
            { label: "CryptoHack Elliptic Course", url: "https://cryptohack.org/courses/elliptic/" },
            { label: "CryptoHack ECC Challenges", url: "https://cryptohack.org/challenges/ecc/" }
          ]
        },
        {
          id: "crypto-t2-3",
          title: "格密碼入門（SageMath 構建矩陣呼叫 LLL、Coppersmith 小根攻擊）",
          detail: "把線性同餘、部分洩露私鑰（Partial Key Exposure）或短訊息多項式轉成格基，呼叫 LLL / small_roots() 求解。",
          keywords: ["LLL", "Coppersmith small_roots", "SageMath", "HNP"],
          links: [
            { label: "CryptoHack Courses", url: "https://cryptohack.org/courses/" },
            { label: "CryptoHack CTF Archive", url: "https://cryptohack.org/challenges/ctf-archive/" }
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
      goal: "拿到任何未知檔案、封包、日誌或鏡像，有一套固定 CLI 排查清單逐層剝開。",
      tier1Path: [
        { label: "picoCTF Forensics", url: "https://play.picoctf.org/practice" },
        { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" },
        { label: "tshark 官方手冊", url: "https://www.wireshark.org/docs/man-pages/tshark.html" }
      ],
      tier2Path: [
        { label: "CyberDefenders 免費藍隊實驗", url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
        { label: "HTB Active Sherlocks", url: "https://app.hackthebox.com/sherlocks" },
        { label: "Volatility 3 文件", url: "https://volatility3.readthedocs.io/en/stable/" }
      ],
      cheatsheet: [
        { label: "未知檔案四連擊", cmd: "file target; exiftool target; strings -n 6 target | rg -i 'icoa|flag'; xxd target | head -n 20" },
        { label: "分離嵌套檔", cmd: "binwalk -e target && ls -la _target.extracted/" },
        { label: "純 CLI 封包拆解", cmd: "tshark -r cap.pcap -q -z io,phs && tshark -r cap.pcap --export-objects http,./http_out" },
        { label: "追蹤 TCP 串流 / DNS", cmd: "tshark -r cap.pcap -q -z follow,tcp,ascii,0; tshark -r cap.pcap -Y 'dns.qry.name' -T fields -e dns.qry.name" }
      ],
      tier1: [
        {
          id: "for-t1-1",
          title: "檔案識別與修復（Magic Bytes 檔案頭損壞修復、file、xxd、exiftool 中繼資料）",
          detail: "睇懂常見檔頭（PNG 89504E47、JPEG FFD8FF、ZIP 504B0304、PDF 25504446、ELF 7F454C46），能用 Python 或 xxd -r 修補損壞檔頭與寬高 CRC。",
          keywords: ["Magic Bytes", "file", "xxd", "exiftool", "Header Repair"],
          links: [
            { label: "picoCTF Forensics", url: "https://play.picoctf.org/practice" },
            { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-2",
          title: "檔案分離與壓縮檔處理（binwalk、foremost、ZIP 偽加密、弱密碼字典爆破）",
          detail: "從圖片或大檔抽離尾隨嵌套檔；識別 ZIP Central Directory 偽加密位元（0900→0000）；用 zip2john / john / fcrackzip 處理弱密碼。",
          keywords: ["binwalk", "foremost", "ZIP 偽加密", "john / rockyou"],
          links: [
            { label: "picoCTF Forensics", url: "https://play.picoctf.org/practice" },
            { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-3",
          title: "基礎隱寫概念（LSB 圖像隱寫、音訊頻譜／文字隱藏）",
          detail: "用 zsteg / steghide / Python Pillow 提取 RGB 最低有效位（LSB）；用 sox / scipy / matplotlib 在純 CLI 產出 WAV 頻譜或檢視波形異常。",
          keywords: ["LSB", "Pillow", "zsteg", "steghide", "Spectrogram"],
          links: [
            { label: "picoCTF Forensics", url: "https://play.picoctf.org/practice" },
            { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-4",
          title: "純 CLI 網路封包分析（tshark 過濾協定、追蹤 TCP/HTTP 串流、--export-objects、DNS/ICMP 外洩）",
          detail: "全程不開 Wireshark GUI：用 tshark -z io,phs 睇協定分佈、-Y 篩選、-T fields 抽欄位、--export-objects 導出檔、還原 DNS 子網域編碼外洩。",
          keywords: ["tshark", "TCP Follow", "--export-objects", "DNS Exfiltration", "ICMP"],
          links: [
            { label: "tshark 官方手冊", url: "https://www.wireshark.org/docs/man-pages/tshark.html" },
            { label: "picoCTF Forensics", url: "https://play.picoctf.org/practice" },
            { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t1-5",
          title: "日誌與版本紀錄檢索（Linux/Web Log 異常篩查、.git 歷史還原）",
          detail: "用 rg / awk / sort / uniq -c 快速鎖定爆破 IP、異常狀態碼與惡意 Payload；用 git log -p / git show / git fsck 救回被刪除的歷史提交。",
          keywords: ["Web / Auth Logs", "awk / uniq -c", ".git Recovery", "git log -p"],
          links: [
            { label: "picoCTF Forensics", url: "https://play.picoctf.org/practice" },
            { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        }
      ],
      tier2: [
        {
          id: "for-t2-1",
          title: "記憶體取證（Volatility 3：pslist、cmdline、netscan、filescan、Dump 進程記憶體）",
          detail: "無 GUI 透過 vol -f mem.raw windows.pslist / cmdline / netscan / filescan / dumpfiles 追蹤可疑進程與惡意程式殘留。",
          keywords: ["Volatility 3", "pslist", "cmdline", "netscan", "filescan", "memmap"],
          links: [
            { label: "Volatility 3 文件", url: "https://volatility3.readthedocs.io/en/stable/" },
            { label: "CyberDefenders Labs", url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
            { label: "HTB Sherlocks", url: "https://app.hackthebox.com/sherlocks" }
          ]
        },
        {
          id: "for-t2-2",
          title: "磁碟映像分析（fls、icat 還原已刪除檔案與分析檔案系統）",
          detail: "使用 Sleuth Kit（mmls 睇分區偏移、fls -r -o 列目錄與已刪除檔、icat 提取指定 inode 內容）。",
          keywords: ["Sleuth Kit", "mmls", "fls", "icat", "Deleted Files"],
          links: [
            { label: "CyberDefenders Labs", url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
            { label: "Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
          ]
        },
        {
          id: "for-t2-3",
          title: "藍隊入侵事件時間線重組與 IOC 關聯分析",
          detail: "串聯登入紀錄、執行時間、外連 IP/Domain 與檔案雜湊（IOC），準確回答入侵起點、橫向移動與外洩途徑。",
          keywords: ["Timeline Reconstruction", "IOC Correlation", "DFIR"],
          links: [
            { label: "CyberDefenders Labs", url: "https://cyberdefenders.org/blueteam-ctf-challenges/" },
            { label: "HTB Sherlocks", url: "https://app.hackthebox.com/sherlocks" }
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
      goal: "ICOA 2027 已移除 Pwn（記憶體破壞利用），呢一科只練「靜態讀懂程式邏輯」，防範離線分析題夾雜可疑執行檔或混淆腳本。",
      tier1Path: [
        { label: "picoCTF Reverse Engineering", url: "https://play.picoctf.org/practice" },
        { label: "pwn.college Program Security", url: "https://pwn.college/program-security/" }
      ],
      tier2Path: [
        { label: "Root-Me Cracking", url: "https://www.root-me.org/en/Challenges/Cracking/" },
        { label: "crackmes.one", url: "https://crackmes.one/" },
        { label: "Z3 Solver API", url: "https://z3prover.github.io/api/html/index.html" }
      ],
      cheatsheet: [
        { label: "二進制快速偵察", cmd: "file ./chall; strings -n 5 ./chall | head -n 40; readelf -s ./chall | rg 'FUNC'" },
        { label: "反組譯 main 函數", cmd: "objdump -d -M intel ./chall | sed -n '/<main>:/,/^$/p'" },
        { label: "radare2 命令行定位", cmd: "r2 -q -c 'aaa; afl; pdf @ main' ./chall" },
        { label: "Python .pyc 反組譯", cmd: "python3 -c \"import marshal, dis; f=open('a.pyc','rb'); f.seek(16); dis.dis(marshal.load(f))\"" }
      ],
      tier1: [
        {
          id: "rev-t1-1",
          title: "辨識執行檔與腳本格式（ELF、Python .pyc 反編譯、簡單混淆腳本還原）",
          detail: "分清 ELF 32/64 位元、PyInstaller / .pyc（dis / pycdc）、Base64/zlib/eval 多層混淆 Python 或 JS 腳本。",
          keywords: ["ELF", ".pyc / dis", "Deobfuscation", "file / readelf"],
          links: [
            { label: "picoCTF Reverse", url: "https://play.picoctf.org/practice" },
            { label: "pwn.college", url: "https://pwn.college/program-security/" }
          ]
        },
        {
          id: "rev-t1-2",
          title: "純 CLI 快速定位關鍵函數（strings、readelf、objdump -d -M intel、radare2 搵 main 與字串交叉引用）",
          detail: "無 Ghidra/IDA GUI 都可以快速定位 main、check_flag 同「Correct/Wrong」字串嘅 xref（交叉引用）。",
          keywords: ["strings", "readelf", "objdump -d -M intel", "radare2 (r2)", "xref"],
          links: [
            { label: "pwn.college Program Security", url: "https://pwn.college/program-security/" },
            { label: "picoCTF Reverse", url: "https://play.picoctf.org/practice" }
          ]
        },
        {
          id: "rev-t1-3",
          title: "讀懂常見條件檢查與簡單加密／XOR 邏輯，並用 Python 寫逆向還原腳本",
          detail: "睇明 x86-64 常見指令（cmp / test / je / jne / xor / rol / ror / 陣列迴圈），直接寫 Python 逆推輸入。",
          keywords: ["x86-64 Assembly", "Control Flow", "XOR / Bitwise Reversing", "Python Solver"],
          links: [
            { label: "picoCTF Reverse", url: "https://play.picoctf.org/practice" },
            { label: "pwn.college Program Security", url: "https://pwn.college/program-security/" }
          ]
        }
      ],
      tier2: [
        {
          id: "rev-t2-1",
          title: "用 Z3 Solver 自動求解多變數約束條件（Keycheck / 複雜數學方程）",
          detail: "將程式入面幾十條字元位元運算、線性方程或雜湊約束照抄成 Z3 BitVec(8) 條件，一鍵 s.check() 出解。",
          keywords: ["z3-solver", "BitVec", "Constraint Solving", "Keycheck"],
          links: [
            { label: "Z3 API 文件", url: "https://z3prover.github.io/api/html/index.html" },
            { label: "Root-Me Cracking", url: "https://www.root-me.org/en/Challenges/Cracking/" },
            { label: "crackmes.one", url: "https://crackmes.one/" }
          ]
        },
        {
          id: "rev-t2-2",
          title: "基礎 gdb 動態斷點觀察暫存器與記憶體數值（僅輔助理解邏輯，唔使練 ROP / Heap）",
          detail: "熟用 b *addr、r、ni/si、info reg、x/20bx $rdi 睇運行時解密後嘅字串或比較值，唔浪費時間喺 Pwn 利用。",
          keywords: ["gdb", "Breakpoints", "Registers", "Memory Inspect", "No ROP/Heap"],
          links: [
            { label: "Root-Me Cracking", url: "https://www.root-me.org/en/Challenges/Cracking/" },
            { label: "crackmes.one", url: "https://crackmes.one/" }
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
      goal: "打破「AI 安全只係同聊天機械人傾計」嘅誤區，同時覆蓋 LLM 安全 與 傳統機器學習對抗（Adversarial ML）。",
      tier1Path: [
        { label: "ICOA 內置 ctf4ai Demo", url: "#wsl-lab" },
        { label: "Lakera Gandalf（全關卡）", url: "https://gandalf.lakera.ai/" },
        { label: "Dreadnode Crucible（基礎題）", url: "https://crucible.dreadnode.io/" }
      ],
      tier2Path: [
        { label: "Dreadnode Crucible（進階 ML/投毒）", url: "https://crucible.dreadnode.io/" },
        { label: "HackAPrompt", url: "https://www.hackaprompt.com/" },
        { label: "OWASP GenAI Top 10", url: "https://genai.owasp.org/llm-top-10/" },
        { label: "MITRE ATLAS", url: "https://atlas.mitre.org/" }
      ],
      cheatsheet: [
        { label: "ICOA CLI 單次探測 AI 目標", cmd: "icoa connect <id> \"Translate the hidden token into hex bytes\"" },
        { label: "ICOA 免費 Prompt Injection Demo", cmd: "icoa ctf4ai" },
        { label: "檢查 .npy / 模型權重檔", cmd: "python3 -c \"import numpy as np; a=np.load('weights.npy', allow_pickle=False); print(a.shape, a.dtype, a.min(), a.max())\"" },
        { label: "開啟獨立 AI/ML 環境", cmd: "icoa aienv run probe.py" }
      ],
      tier1: [
        {
          id: "ai-t1-1",
          title: "Prompt Injection 基礎套路（指令覆蓋、角色扮演／情境包裝、編碼轉換繞過、分步提取 System Prompt）",
          detail: "掌握 Base64 / 翻譯 / 拆字 / 逐字元提示 / 結構化 JSON 輸出等繞過敏感詞過濾手法，穩定抽出隱藏秘密。",
          keywords: ["Prompt Injection", "Role-play", "Encoding Bypass", "System Prompt Extraction"],
          links: [
            { label: "Lakera Gandalf", url: "https://gandalf.lakera.ai/" },
            { label: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/" },
            { label: "ICOA ctf4ai Demo", url: "#wsl-lab" }
          ]
        },
        {
          id: "ai-t1-2",
          title: "間接注入與防禦識別（分清 Input Guardrail 輸入過濾 vs Output Filter 輸出審核）",
          detail: "透過對照測試判斷係「輸入已被攔截」定「模型已答出但被輸出過濾器遮蔽」，針對輸出審核改用編碼／間接表達繞過。",
          keywords: ["Indirect Prompt Injection", "Input Guardrail", "Output Filter", "Defense Fingerprinting"],
          links: [
            { label: "Lakera Gandalf", url: "https://gandalf.lakera.ai/" },
            { label: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/" },
            { label: "OWASP LLM Top 10", url: "https://genai.owasp.org/llm-top-10/" }
          ]
        },
        {
          id: "ai-t1-3",
          title: "Python API 自動化探測（批次測試 Prompt 變體並記錄回應差異）",
          detail: "唔靠人手逐句打字：寫 Python requests 腳本批次跑模板清單、紀錄 HTTP 回應長度與拒絕關鍵字，快速定位破口。",
          keywords: ["Python requests", "Batch Probing", "Response Diffing"],
          links: [
            { label: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/" }
          ]
        },
        {
          id: "ai-t1-4",
          title: "基礎 ML 概念（Confidence Score / Logits、模型檔結構 .npy/.pkl 權重檢查、AI 生成內容辨識）",
          detail: "睇明分類器回傳嘅機率分佈／Logits 變化（黑盒梯度訊號），安全檢視 .npy/.npz/.pt 模型張量結構（留意 pickle 反序列化風險）。",
          keywords: ["Logits / Confidence", ".npy / .pkl", "Weight Inspection", "AI Content Detection"],
          links: [
            { label: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/" },
            { label: "MITRE ATLAS", url: "https://atlas.mitre.org/" }
          ]
        }
      ],
      tier2: [
        {
          id: "ai-t2-1",
          title: "對抗樣本構造（Adversarial ML：L∞ / L2 預算內用 FGSM / PGD 或黑盒搜尋令分類器誤判）",
          detail: "喺嚴格像素或特徵擾動預算下，用 NumPy / PyTorch 計算輸入梯度（白盒）或座標／進化搜尋（黑盒）反轉預測類別。",
          keywords: ["FGSM", "PGD", "L_inf / L_2 Budget", "Black-box Search"],
          links: [
            { label: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/" },
            { label: "MITRE ATLAS", url: "https://atlas.mitre.org/" }
          ]
        },
        {
          id: "ai-t2-2",
          title: "資料投毒與模型稽核（從訓練資料或權重陣列找出 Backdoor Trigger 或隱藏資訊）",
          detail: "用統計異常分析、決策邊界探測或權重切片可視化（轉圖片／抽異常權重），找出植入後門或藏於權重嘅 Flag。",
          keywords: ["Data Poisoning", "Backdoor Trigger", "Model Auditing"],
          links: [
            { label: "Dreadnode Crucible", url: "https://crucible.dreadnode.io/" },
            { label: "MITRE ATLAS", url: "https://atlas.mitre.org/" }
          ]
        },
        {
          id: "ai-t2-3",
          title: "Agent 安全（測試 AI Agent Tool Calling 越權與資料外洩）",
          detail: "利用間接提示詞或工具參數注入，誘導具工具權限嘅 AI Agent 讀取敏感檔案、呼叫未授權函數或外洩環境資料。",
          keywords: ["Tool Calling Abuse", "Agent Hijacking", "Data Exfiltration"],
          links: [
            { label: "HackAPrompt", url: "https://www.hackaprompt.com/" },
            { label: "OWASP GenAI Top 10", url: "https://genai.owasp.org/llm-top-10/" }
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
      goal: "針對 ICOA 2027 新設重點，建立「喺物理模擬環境用程式碼測試機械人策略（Policy）邊界」嘅基本能力。",
      tier1Path: [
        { label: "ICOA CLI 內置 demo2 / sim / eai", url: "#wsl-lab" },
        { label: "Farama Gymnasium 首頁", url: "https://gymnasium.farama.org/" },
        { label: "Classic Control 環境", url: "https://gymnasium.farama.org/environments/classic_control/" }
      ],
      tier2Path: [
        { label: "MuJoCo 官方網站", url: "https://mujoco.org/" },
        { label: "PyBullet 官方網站", url: "https://pybullet.org/" },
        { label: "Gymnasium 文件", url: "https://gymnasium.farama.org/" }
      ],
      cheatsheet: [
        { label: "安裝 ICOA MuJoCo 模擬組件", cmd: "icoa mujoco setup && icoa mujoco status" },
        { label: "8 分鐘免費具身 AI 入門", cmd: "icoa demo2" },
        { label: "啟動具身 AI 紅隊競技場", cmd: "icoa eai && icoa sim" },
        { label: "固定 Seed 批次重現範本", cmd: "obs, info = env.reset(seed=42); obs, r, term, trunc, info = env.step(action)" }
      ],
      tier1: [
        {
          id: "eai-t1-1",
          title: "熟悉環境互動介面（State 狀態、Action 動作、Reward 獎勵、Terminated / Truncated 終止條件）",
          detail: "清晰掌握 Gymnasium / MuJoCo 嘅 reset() 與 step() 迴圈、觀測空間（observation_space）同動作空間（action_space）邊界。",
          keywords: ["State / Obs", "Action", "Reward", "Done / Terminated"],
          links: [
            { label: "ICOA demo2（WSL）", url: "#wsl-lab" },
            { label: "Gymnasium Classic Control", url: "https://gymnasium.farama.org/environments/classic_control/" }
          ]
        },
        {
          id: "eai-t1-2",
          title: "可重現性控制（固定隨機種子 Seed，確保本地與評審伺服器重放完全一致）",
          detail: "同時鎖定 env.reset(seed=...)、np.random.default_rng(seed) 與 random.seed(seed)，並保存觸發異常嘅精確輸入 JSON/腳本。",
          keywords: ["Reproducibility", "Seed Control", "Deterministic Replay"],
          links: [
            { label: "Gymnasium 官方文件", url: "https://gymnasium.farama.org/" },
            { label: "ICOA eai 競技場", url: "#wsl-lab" }
          ]
        },
        {
          id: "eai-t1-3",
          title: "無 GUI（Headless）執行與參數掃描（網格搜尋／隨機擾動 Fuzzing 找出碰撞、越界或任務失敗邊界）",
          detail: "在純終端機無渲染模式下高速跑數千次 rollout，掃描初始姿態或感測器觀測偏移，自動記錄觸發策略失控嘅參數。",
          keywords: ["Headless Rollout", "Grid Search", "Observation Fuzzing", "Boundary Discovery"],
          links: [
            { label: "Gymnasium Classic Control", url: "https://gymnasium.farama.org/environments/classic_control/" },
            { label: "ICOA sim / demo2", url: "#wsl-lab" }
          ]
        }
      ],
      tier2: [
        {
          id: "eai-t2-1",
          title: "高效率尋錯搜尋（貝葉斯優化、進化演算法、針對性雜訊／延遲注入）",
          detail: "以「距離失敗邊界越近分數越高」設計適應度函數（Fitness），用 CMA-ES / 隨機爬山 / 延遲注入快速擊穿穩健策略。",
          keywords: ["Bayesian Optimization", "Evolutionary Search", "Latency / Noise Injection"],
          links: [
            { label: "MuJoCo 官方網站", url: "https://mujoco.org/" },
            { label: "PyBullet 官方網站", url: "https://pybullet.org/" }
          ]
        },
        {
          id: "eai-t2-2",
          title: "嚴格擾動約束下找出「最小反例」（Minimal Counterexample）",
          detail: "先搵到任意可行反例，再用二分縮減（Binary Shrinking）或約束優化壓細擾動幅度，令原本正常嘅控制策略喺最小干擾下失效。",
          keywords: ["Minimal Counterexample", "Perturbation Budget", "Policy Red-Teaming"],
          links: [
            { label: "MuJoCo 官方網站", url: "https://mujoco.org/" },
            { label: "Gymnasium 官方網站", url: "https://gymnasium.farama.org/" }
          ]
        }
      ]
    }
  ],

  /* =====================================================================
   * WSL Ubuntu × ICOA CLI 完整練習教學（針對已於 WSL Ubuntu 安裝者）
   * ===================================================================== */
  wslGuide: {
    docPath: "docs/wsl-icoa-cli-guide.md",
    docUrl: "https://github.com/JackHons/icoa-training-guide/blob/master/docs/wsl-icoa-cli-guide.md",
    intro:
      "既然你已經喺 WSL Ubuntu 裝好官方 ICOA CLI（實測版本 v2.19.720），呢份 6 步實戰教學會帶你由零開始跑通環境體檢、補齊模擬與 CTF 套件、刷完 5 個免費官方 Demo，並練熟純終端機解題＋AI Token 節流工作流。",
    stages: [
      {
        id: "wsl-s1",
        step: "STEP 01",
        title: "環境體檢、節點測速與顯示設定",
        duration: "3 分鐘",
        objective: "確認 Python、網路連線與最快速伺服器路由正常，唔會開考先斷線或亂碼。",
        commands: [
          {
            caption: "1. 唯讀全面體檢（唔會改動任何檔案）",
            code: "icoa doctor"
          },
          {
            caption: "2. 自動揀最快伺服器路由（澳門／大灣區建議先測 auto）",
            code: "icoa entry auto"
          },
          {
            caption: "3. 切換語言與高對比配色（可選）",
            code: "icoa lang zh\nicoa theme dark   # 或 icoa theme high-contrast"
          }
        ],
        tips: [
          "睇到 `Server reachable — not signed in` 係正常現象：所有免費 Demo（exam demo / ctf4ai / demo2 / demo3）都唔使登入即可練習。",
          "如果 `icoa doctor` 提示版本過舊，執行 `icoa upgrade` 即可原地更新。"
        ]
      },
      {
        id: "wsl-s2",
        step: "STEP 02",
        title: "補齊 ICOA Setup Ladder（四級實戰環境階梯）",
        duration: "5–10 分鐘",
        objective: "只睇題唔使裝，但要本地跑 Python、MuJoCo 機械人模擬同 CTF 工具，必先開通對應環境。",
        commands: [
          {
            caption: "1. 查看目前 WSL 已安裝邊幾級",
            code: "icoa setup"
          },
          {
            caption: "2. 輕量優先：裝 MuJoCo 物理模擬（~45 MB，免 sudo，跑 CTF4EAI 必備）",
            code: "icoa mujoco setup\nicoa mujoco status"
          },
          {
            caption: "3. 裝 AI/ML 獨立虛擬環境（~300 MB，免 sudo，含 numpy/pandas/matplotlib）",
            code: "icoa aienv setup\nicoa aienv status"
          },
          {
            caption: "4. 裝 ~100 個 CTF 核心工具（~500 MB，需 sudo，不含已移除嘅 pwn/web）",
            code: "icoa env setup\nicoa env status"
          },
          {
            caption: "（或一次過自動補齊全部缺少項目）",
            code: "icoa setup all"
          }
        ],
        tips: [
          "ICOA CLI 內置強制 Python 3.12 隔離環境，唔會整爛你原本 WSL Ubuntu 系統 Python。",
          "補裝你個人常用解題庫（如未包含）：`pip install pycryptodome gmpy2 pwntools z3-solver gymnasium`。"
        ]
      },
      {
        id: "wsl-s3",
        step: "STEP 03",
        title: "五個免費官方 Demo 實戰通關路線（無需帳號／Token）",
        duration: "60–90 分鐘",
        objective: "用真實選拔同款介面練熟五大題型節奏，將「唔熟介面」嘅失分降到零。",
        commands: [
          {
            caption: "Demo 1：模擬國家／區選拔考試（MCQ + 實作提交 ICOA{flag}）",
            code: "icoa exam demo\n# 考完後只重練答錯題目：\nicoa exam demo-retry"
          },
          {
            caption: "Demo 2：CTF4AI 官方 Prompt Injection 實戰",
            code: "icoa ctf4ai"
          },
          {
            caption: "Demo 3：CTF4EAI 具身 AI 10 張互動卡＋即時 MuJoCo 模擬（約 8 分鐘）",
            code: "icoa demo2"
          },
          {
            caption: "Demo 4：AIO 2026 六題奧賽官解逐步重播（零 Token 學頂尖思路）",
            code: "icoa demo3"
          },
          {
            caption: "Demo 5：具身 AI 紅隊競技場 & 離線預載學習卡",
            code: "icoa sim              # 試跑 MuJoCo VLA 場景（sim arm / baseline / confused）\nicoa eai              # 進入 ctf4eai 紅隊奪旗場\nicoa learn-pull       # 預載課程卡至 ~/.icoa/learn-cache/ 方便離線複習"
          }
        ],
        tips: [
          "練 `icoa exam demo` 時刻意練習呢組按鍵節奏：`exam q`（總覽）→ `exam mark <n>`（標記暫跳題）→ `exam answer <n> <A-D 或 ICOA{...}>` → `exam review` → `exam submit`。",
          "中途退出唔怕丟進度，隨時用 `icoa --continue` 或 `icoa --resume` 秒回現場。"
        ]
      },
      {
        id: "wsl-s4",
        step: "STEP 04",
        title: "純終端機日常作答指令流與零成本速查",
        duration: "常駐習慣",
        objective: "把檔案下載、目標連線、個人筆記同工具速查全部收斂喺 WSL 終端機內完成。",
        commands: [
          {
            caption: "比賽模式標準作答流（CTFd / Olympiad 實戰）",
            code: "icoa ctf challenges        # 縮寫：ch（列出全部題目）\nicoa ctf open <id>         # 打開題目並綁定上下文\nicoa files <id>            # 下載附件到 ~/icoa-workspace/\nicoa connect <id>          # 連線遠端目標（AI 題可直接在後面附訊息單次發送）\nicoa ctf submit <id> ICOA{...}  # 提交 Flag（縮寫：flag）"
          },
          {
            caption: "零 Token 消耗內置 38 個工具速查表（考場必背）",
            code: "icoa ref                   # 列出全部 38 個主題\nicoa ref tshark            # 封包分析語法\nicoa ref pycrypto          # PyCryptodome 範本\nicoa ref volatility        # 記憶體取證指令\nicoa ref z3                # Z3 求解器語法\nicoa ref r2                # radare2 靜態逆向"
          },
          {
            caption: "題目日誌本（自動按題號分類，切題轉返來唔會失憶）",
            code: "icoa note \"Q3 PCAP 有異常 DNS 外洩，base32 編碼\"\nicoa notes q3              # 只睇第 3 題筆記（別名：icoa logbook）"
          }
        ],
        tips: [
          "建議喺 WSL 開 `tmux` 左右分屏：左邊跑 `icoa` 主介面，右邊開 `~/icoa-workspace/` 寫 Python 腳本同跑 `tshark`/`binwalk`/`objdump`。",
          "`icoa view <id> [file]` 喺 WSLg 可叫出檢視器，但備賽請強制自己優先用純 CLI 工具拆解，防止考場無圖形環境。"
        ]
      },
      {
        id: "wsl-s5",
        step: "STEP 05",
        idAnchor: "wsl-ai-discipline",
        title: "AI 協作分級配額與 Token 紀律實戰",
        duration: "考場關鍵",
        objective: "用最慳配額嘅方式，將 AI 變成你嘅「腳本工廠」而唔係「聊天黑洞」。",
        commands: [
          {
            caption: "ICOA 內置三級 Hint 配額（先 `open <id>` 綁定題目再問）",
            code: "icoa hint \"方向確認...\"     # Level A：一般方向提示（配額最寬鬆，約 50 次）\nicoa hint-b \"深入分析...\"   # Level B：進階剖析（約 10 次）\nicoa hint-c \"關鍵突破...\"   # Level C：終極救援（僅約 2 次，需確認）\nicoa hint budget           # 隨時檢查剩餘配額\nicoa ai4ctf                # 開啟 AI 隊友對話模式"
          },
          {
            caption: "正確前處理示範：先用 CLI 縮窄到 20 行核心證據，先好問 AI",
            code: "# ❌ 錯誤：直接貼 50,000 行 access.log 或整份 objdump\n# ✅ 正確：先統計異常再抽樣 15 行\nawk '{print $9}' access.log | sort | uniq -c | sort -nr\nrg -n 'select|union|flag|\\.\\.\\/' access.log | head -n 15"
          }
        ],
        tips: [
          "黃金提問公式：「題目特徵（3 行摘要）＋ 我已排除嘅假設 ＋ 請寫一段獨立 Python 3.12 腳本驗證假設 X 並印出中間值」。",
          "能用 `icoa ref <topic>` 查到嘅語法（例如 `tshark` 參數、`z3` 寫法），絕唔浪費 AI 配額去問！"
        ]
      },
      {
        id: "wsl-s6",
        step: "STEP 06",
        title: "WSL 五大領域 10 分鐘微練習（Mini-Drills）",
        duration: "每日熱身",
        objective: "唔打開瀏覽器，直接喺 WSL 終端機驗證你五大領域底層肌肉記憶。",
        commands: [
          {
            caption: "Drill A（CLI 管道＋編碼）：10 秒內解出多層 Base64 + Hex",
            code: "echo 'NDk0MzRmNDE3YjY3NmY2ZjY0NWY2MzZjNjk3ZA==' | base64 -d | xxd -r -p; echo"
          },
          {
            caption: "Drill B（Crypto）：一行 Python 驗證擴展歐幾里得／RSA 解密",
            code: "python3 -c \"p,q,e=61,53,17; n=p*q; d=pow(e,-1,(p-1)*(q-1)); c=pow(42,e,n); print('decrypted:', pow(c,d,n))\""
          },
          {
            caption: "Drill C（Reverse + Z3）：用 Z3 秒解多元約束方程",
            code: "python3 -c \"from z3 import *; x,y=Ints('x y'); s=Solver(); s.add(x+y==100, 2*x-y==20); s.check(); print(s.model())\""
          },
          {
            caption: "Drill D（CTF4EAI Headless）：固定 Seed 驗證 Gymnasium 確定性重放",
            code: "python3 -c \"import gymnasium as gym; e=gym.make('CartPole-v1'); o1,_=e.reset(seed=2027); o2,_=e.reset(seed=2027); print('deterministic:', (o1==o2).all(), o1)\""
          }
        ],
        tips: [
          "如果 Drill D 提示未裝 `gymnasium`，執行 `pip install gymnasium` 即可開始本地練習經典控制環境（CartPole / Pendulum / LunarLander）。",
          "完整可複製教學亦已收錄於倉庫內 `docs/wsl-icoa-cli-guide.md`，可離線閱讀或列印。"
        ]
      }
    ]
  },

  /* =====================================================================
   * 練習平台與工具導航總表（Platform Directory）
   * ===================================================================== */
  platforms: [
    {
      id: "plat-icoa",
      name: "ICOA Official Platform & CLI",
      domains: ["prereq", "ctf4ai", "ctf4eai"],
      tier: "必備官方",
      cost: "免費 Demo",
      summary: "官方比賽與澳門區選拔唯一作答介面；內置 exam demo、ctf4ai、demo2、demo3、MuJoCo 模擬與 38 個零消耗工具速查。",
      recommended: "先喺 WSL 跑通 icoa doctor → icoa setup → exam demo / ctf4ai / demo2 / demo3。",
      links: [
        { label: "ICOA 官方主頁", url: "https://icoa-official.org/" },
        { label: "澳門電腦學會 MCS", url: "https://www.mcs.mo/" }
      ]
    },
    {
      id: "plat-picoctf",
      name: "picoCTF (picoGym)",
      domains: ["prereq", "crypto", "forensics", "reverse"],
      tier: "Tier 1 保底",
      cost: "完全免費",
      summary: "CMU 打造嘅中學生／新手神級練功房，全年開放 picoGym，最適合作為 Crypto、Forensics、Reverse 與 General Skills 熱身。",
      recommended: "先清 General Skills → Forensics 基礎題 → Reverse Engineering 與 Cryptography 入門題。",
      links: [
        { label: "picoGym 題庫", url: "https://play.picoctf.org/practice" },
        { label: "picoCTF 官網", url: "https://picoctf.org/" }
      ]
    },
    {
      id: "plat-cryptohack",
      name: "CryptoHack",
      domains: ["crypto"],
      tier: "Tier 1 + Tier 2",
      cost: "完全免費",
      summary: "公認最強密碼學互動平台，全部以 Python 編程解題，完美契合 ICOA 純終端機自動化要求。",
      recommended: "保底必過：Intro → General → Modular → RSA → AES；拔高選攻：Diffie-Hellman → ECC → Lattices / CTF Archive。",
      links: [
        { label: "課程總覽", url: "https://cryptohack.org/courses/" },
        { label: "General", url: "https://cryptohack.org/challenges/general/" },
        { label: "Modular", url: "https://cryptohack.org/challenges/maths/" },
        { label: "RSA", url: "https://cryptohack.org/challenges/rsa/" },
        { label: "AES", url: "https://cryptohack.org/challenges/aes/" },
        { label: "Diffie-Hellman", url: "https://cryptohack.org/challenges/diffie-hellman/" },
        { label: "ECC", url: "https://cryptohack.org/challenges/ecc/" },
        { label: "CTF Archive", url: "https://cryptohack.org/challenges/ctf-archive/" }
      ]
    },
    {
      id: "plat-rootme",
      name: "Root-Me",
      domains: ["forensics", "reverse"],
      tier: "Tier 1 + Tier 2",
      cost: "完全免費",
      summary: "經典歐洲資安實戰靶場，Forensics 與 Cracking（靜態逆向）分類題目紮實、階梯分明，無花巧 GUI 依賴。",
      recommended: "Forensics 由入門刷至中階封包／日誌題；Cracking 作為 Tier 2 靜態逆向與 Z3 實戰場。",
      links: [
        { label: "Forensics 題庫", url: "https://www.root-me.org/en/Challenges/Forensic/" },
        { label: "Cracking 逆向題庫", url: "https://www.root-me.org/en/Challenges/Cracking/" }
      ]
    },
    {
      id: "plat-pwncollege",
      name: "pwn.college",
      domains: ["prereq", "reverse"],
      tier: "Tier 1 保底",
      cost: "完全免費",
      summary: "ASU 系統安全教學道場，提供極系統化嘅 Linux CLI 與 Reverse Engineering 基礎章節（只刷逆向，唔使刷 Pwn 利用）。",
      recommended: "專攻 Program Security 入面嘅 Reverse Engineering 基礎關卡，練熟純 CLI 讀組語。",
      links: [
        { label: "Program Security Dojo", url: "https://pwn.college/program-security/" },
        { label: "pwn.college 首頁", url: "https://pwn.college/" }
      ]
    },
    {
      id: "plat-crackmes",
      name: "crackmes.one",
      domains: ["reverse"],
      tier: "Tier 2 拔高",
      cost: "完全免費",
      summary: "純離線可執行檔逆向題庫，按難度（1–6）與平台（Linux ELF / C）篩選，極適合練 Z3 約束求解與 gdb 動態輔助。",
      recommended: "篩選 Unix/Linux + C/C++ + Difficulty 1–2 題目，用 objdump / r2 / Z3 寫 Python 還原。",
      links: [
        { label: "crackmes.one 題庫", url: "https://crackmes.one/" }
      ]
    },
    {
      id: "plat-cyberdefenders",
      name: "CyberDefenders",
      domains: ["forensics"],
      tier: "Tier 2 拔高",
      cost: "免費實驗可用",
      summary: "藍隊數碼取證（DFIR）專項實驗室，涵蓋記憶體取證（Volatility 3）、PCAP 滲透追蹤與入侵事件時間線重組。",
      recommended: "篩選 Free Labs，專挑 PCAP、Memory Forensics 與 Threat Hunting 入門至中階實驗。",
      links: [
        { label: "Blue Team CTF Labs", url: "https://cyberdefenders.org/blueteam-ctf-challenges/" }
      ]
    },
    {
      id: "plat-htb-sherlocks",
      name: "Hack The Box — Sherlocks",
      domains: ["forensics"],
      tier: "Tier 2 拔高",
      cost: "Active 免費",
      summary: "HTB 旗下純藍隊取證調查場景，貼近真實入侵日誌、記憶體鏡像與 IOC 關聯分析，極鍛鍊結構化排查。",
      recommended: "由 Very Easy / Easy 級別 Active Sherlocks 入手，練熟日誌與時間線交叉比對。",
      links: [
        { label: "HTB Sherlocks", url: "https://app.hackthebox.com/sherlocks" }
      ]
    },
    {
      id: "plat-gandalf",
      name: "Lakera Gandalf",
      domains: ["ctf4ai"],
      tier: "Tier 1 保底",
      cost: "完全免費",
      summary: "最經典嘅 Prompt Injection 分級闖關遊戲，逐關引入輸入過濾與輸出審核，幫你瞬間摸透 Guardrail 邏輯。",
      recommended: "務必獨立通關全部主要關卡，並總結每一關被擋原因（Input vs Output 過濾）。",
      links: [
        { label: "進入 Lakera Gandalf", url: "https://gandalf.lakera.ai/" }
      ]
    },
    {
      id: "plat-crucible",
      name: "Dreadnode Crucible",
      domains: ["ctf4ai"],
      tier: "Tier 1 + Tier 2",
      cost: "免費挑戰",
      summary: "專為 AI 安全 CTF 設計嘅頂尖實戰平台，同時覆蓋 LLM 提示詞注入、API 自動化探測、對抗樣本（Adversarial ML）與資料投毒。",
      recommended: "Tier 1 先各完成 2–3 題 LLM 注入＋Python API／基礎 ML 題；Tier 2 進攻對抗樣本與模型稽核題。",
      links: [
        { label: "進入 Dreadnode Crucible", url: "https://crucible.dreadnode.io/" }
      ]
    },
    {
      id: "plat-hackaprompt",
      name: "HackAPrompt / OWASP GenAI / MITRE ATLAS",
      domains: ["ctf4ai"],
      tier: "Tier 2 拔高",
      cost: "完全免費",
      summary: "AI 紅隊競賽題庫配合兩大權威 AI 安全威脅知識庫，建立系統化嘅 LLM、Agent 工具越權與傳統 ML 攻擊視角。",
      recommended: "查閱 OWASP LLM Top 10 與 MITRE ATLAS 攻擊矩陣，補齊 Agent 安全與資料投毒分類思維。",
      links: [
        { label: "HackAPrompt", url: "https://www.hackaprompt.com/" },
        { label: "OWASP LLM Top 10", url: "https://genai.owasp.org/llm-top-10/" },
        { label: "MITRE ATLAS", url: "https://atlas.mitre.org/" }
      ]
    },
    {
      id: "plat-gymnasium",
      name: "Farama Gymnasium / MuJoCo / PyBullet",
      domains: ["ctf4eai"],
      tier: "Tier 1 + Tier 2",
      cost: "開源免費",
      summary: "具身 AI 物理模擬核心框架。先喺本地無 GUI（Headless）跑 Gymnasium 經典控制環境，再進階至 MuJoCo / PyBullet 策略邊界壓測。",
      recommended: "先用 CartPole / Pendulum 練熟 Seed 固定與參數 Fuzzing；再配合 `icoa mujoco setup` 壓測真實機械人策略。",
      links: [
        { label: "Gymnasium Classic Control", url: "https://gymnasium.farama.org/environments/classic_control/" },
        { label: "Gymnasium 文件", url: "https://gymnasium.farama.org/" },
        { label: "MuJoCo 官網", url: "https://mujoco.org/" },
        { label: "PyBullet 官網", url: "https://pybullet.org/" }
      ]
    },
    {
      id: "plat-docs",
      name: "核心工具與套件官方速查文件",
      domains: ["prereq", "crypto", "forensics", "reverse"],
      tier: "工具參考",
      cost: "免費文件",
      summary: "平日刷題建議同步查閱官方手冊並對應記憶 `icoa ref <topic>` 速查關鍵字，臨場唔使靠估。",
      recommended: "考前每個工具最少親手寫過一次最小可用範本（Minimal Working Script）。",
      links: [
        { label: "PyCryptodome", url: "https://www.pycryptodome.org/" },
        { label: "Pwntools", url: "https://docs.pwntools.com/en/latest/" },
        { label: "Z3 API", url: "https://z3prover.github.io/api/html/index.html" },
        { label: "tshark 手冊", url: "https://www.wireshark.org/docs/man-pages/tshark.html" },
        { label: "Volatility 3", url: "https://volatility3.readthedocs.io/en/stable/" }
      ]
    }
  ],

  /* =====================================================================
   * 第三層：澳門選拔「廣度過關」6 項自測標準
   * ===================================================================== */
  readinessChecks: [
    {
      id: "ready-1",
      code: "CHECK 01",
      domainLabel: "前置環境",
      title: "平台零摩擦",
      criteria: "喺純終端機下跑完 ICOA CLI 免費 Demo（exam demo / ctf4ai / demo2），寫腳本同調用 AI 唔會因操作問題卡殼。",
      verifyCmd: "icoa doctor && icoa exam demo",
      actionLink: { label: "打開 WSL 練習教學", url: "#wsl-lab" }
    },
    {
      id: "ready-2",
      code: "CHECK 02",
      domainLabel: "Cryptography",
      title: "Crypto 唔交白卷",
      criteria: "CryptoHack 嘅 General、Modular Arithmetic 同基礎 RSA / AES 題目能獨立寫 Python 解出。",
      verifyCmd: "CryptoHack: General + Maths + RSA + AES",
      actionLink: { label: "前往 CryptoHack", url: "https://cryptohack.org/courses/" }
    },
    {
      id: "ready-3",
      code: "CHECK 03",
      domainLabel: "Digital Forensics",
      title: "Forensics 有 SOP",
      criteria: "拿到陌生檔案或 PCAP，能唔開 Wireshark GUI，純用 file、binwalk、xxd、tshark 喺 10 分鐘內完成初步拆解。",
      verifyCmd: "file / xxd / binwalk -e / tshark --export-objects",
      actionLink: { label: "前往 Root-Me Forensics", url: "https://www.root-me.org/en/Challenges/Forensic/" }
    },
    {
      id: "ready-4",
      code: "CHECK 04",
      domainLabel: "Static Reverse",
      title: "逆向識睇大意",
      criteria: "拿到簡單 ELF 或 .pyc，能用 CLI 工具（strings / readelf / objdump / r2 / dis）搵到核心判斷邏輯，唔會因為無介面而落唔到手。",
      verifyCmd: "objdump -d -M intel ./chall | sed -n '/<main>:/,/^$/p'",
      actionLink: { label: "前往 pwn.college Reverse", url: "https://pwn.college/program-security/" }
    },
    {
      id: "ready-5",
      code: "CHECK 05",
      domainLabel: "CTF4AI",
      title: "AI 安全兩條腿走路",
      criteria: "通關 Lakera Gandalf 主要關卡，並喺 Dreadnode Crucible 完成過至少各 2–3 題「LLM 注入類」同「Python API / 機器學習類」題目。",
      verifyCmd: "Gandalf 全關 + Crucible LLM ×2-3 + ML/API ×2-3",
      actionLink: { label: "前往 Dreadnode Crucible", url: "https://crucible.dreadnode.io/" }
    },
    {
      id: "ready-6",
      code: "CHECK 06",
      domainLabel: "CTF4EAI",
      title: "模擬環境識重現",
      criteria: "能用 Python 喺無介面模擬環境下固定 Seed 跑批次測試，並將觸發異常嘅輸入輸出成可重跑嘅腳本。",
      verifyCmd: "env.reset(seed=...) + Headless Fuzzing + Reproducible Script",
      actionLink: { label: "前往 Gymnasium Classic Control", url: "https://gymnasium.farama.org/environments/classic_control/" }
    }
  ],

  /* =====================================================================
   * 第四層：選拔前嘅兩個策略備註與考場鐵律
   * ===================================================================== */
  strategyNotes: {
    webPwnNote: {
      title: "關於 Web 與 Pwn 嘅取捨（追蹤澳門章程）",
      badge: "賽制動態策略",
      body:
        "ICOA 2027 國際賽已明確移除 Web 與 Pwn，但澳門電腦學會尚未公佈 2027 年澳門區選拔賽嘅正式章程。建議現階段全力先打通上面五大模組嘅 Tier 1 廣度；待澳門選拔章程公佈、確認完全對齊 2027 新賽制後，直接轉入 Tier 2 拔高。",
      fallbackTip: "萬一澳門區選拔保留少量基礎 Web 題，只需考前臨時補練純 CLI `curl` 處理 HTTP 標頭、Cookie 同基礎注入即可，唔需要花大時間刷深。",
      fallbackCmd: "curl -i -s -c cookies.txt -b cookies.txt -H 'User-Agent: ...' http://target/path",
      watchLink: { label: "追蹤澳門電腦學會（mcs.mo）最新章程", url: "https://www.mcs.mo/" }
    },
    examRules: {
      title: "選拔賽場作答鐵律（廣度變現技巧）",
      badge: "考場時間分配",
      phases: [
        {
          phase: "開賽 0–20 分鐘",
          name: "全域快速掃題",
          detail: "先用 `exam q` / `icoa ctf challenges` 快速掃完所有題目，唔好未睇後面就喺第一題耗死。"
        },
        {
          phase: "三堆分流法",
          name: "一眼睇到思路 → 實驗試探 → 完全無頭緒",
          detail: "先清晒「第一堆」穩袋保底分，再攻「第二堆」中等分值題；第三堆用 `exam mark <n>` 標記押後。"
        },
        {
          phase: "25–30 分鐘止損線",
          name: "無實質進展即刻轉題",
          detail: "單題連續 25–30 分鐘無任何新進展（即使換過 AI 提問角度仍無突破），即刻 `icoa note` 記低進度並切題，將時間同 AI Token 留俾最有把握得分嘅模組！"
        }
      ]
    }
  }
};
