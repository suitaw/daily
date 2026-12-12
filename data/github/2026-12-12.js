DAILY_DATA["github/2026-12-12"] = {
  "date": "2026-12-12",
  "highlight": "今天最值得动手试的是 Cloudflare 开源的 security-audit-skill——给 Claude Code 装上以后，花几分钟就能帮自己那些挂在网上的单文件小工具审查一遍常见漏洞，装好立刻能用。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "KKKKhazix/khazix-skills",
      "deploy": ["phone", "pc"],
      "title": "给 Claude Code 装 7 个现成技能包",
      "lang": "Python",
      "stars": "23,455",
      "today": "178",
      "body": "作者是一位做 AI 自媒体的博主，把自己常用的 7 个 Claude Code / Codex 技能打包开源，包括帮你调用本机其它 AI 工具交叉检查代码、把模糊想法整理成任务说明、扫描硬盘生成清理报告、同步项目文档、写长文等。每个技能就是一份放进技能文件夹的说明文件，Claude Code 读到后照着做。7 个技能可以单独装，也能用插件市场一次装完。",
      "explain": "「Skill」是给 Claude Code 这类编码 Agent 看的一份「操作说明书」，它不是独立程序，是一段教 AI 该走哪些步骤的文字，装上以后 AI 才知道该怎么干这件事。「插件市场」（plugin marketplace）是 Claude Code 里一次性批量装一堆技能的功能，类似应用商店。",
      "opinion": "里面「用其他 AI 工具交叉检查代码」「硬盘清理报告」「同步项目文档」这几个对日常写代码、整理项目比较实用，装上就能用，不用改任何代码。七个不一定全都用得上，先挑感兴趣的单独装，别一次全装乱了自己的技能列表。📱 手机上：技能本身是文字说明，不挑系统，Termux 里的 Claude Code 一样能读，装的命令跟电脑上完全一样。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（命令一样）",
          "intro": "推荐用插件市场一次装完七个；只想先试一个的话也可以照 README 里说的手动把某个技能文件夹复制到技能目录。",
          "steps": [
            { "text": "打开 Claude Code，添加这个技能市场：", "code": "/plugin marketplace add KKKKhazix/khazix-skills" },
            { "text": "装上全部技能：", "code": "/plugin install khazix-skills@khazix-skills" }
          ],
          "done": "重新开一个 Claude Code 对话，问它「你有哪些技能」，能看到 agent-cast、leader、storage-analyzer 这些名字就是装好了。"
        }
      ],
      "url": "https://github.com/KKKKhazix/khazix-skills"
    },
    {
      "emoji": "🛠",
      "repo": "cloudflare/security-audit-skill",
      "deploy": ["phone", "pc"],
      "title": "给 Claude Code 装一个代码安全审查员",
      "lang": "JavaScript",
      "stars": "85,214",
      "today": "462",
      "body": "Cloudflare 官方开源的一个 Claude Code / Codex 技能，装上后能让 AI 对一整个项目或某一次改动做安全审查，找 SQL 注入、XSS 这类常见漏洞，是真的去读代码分析出来的线索，不是瞎编。默认不会真的跑代码，只有给它一个隔离的沙箱环境时才会执行验证。审完会生成一份报告文件，列出发现的问题和严重程度。",
      "explain": "XSS（跨站脚本）是攻击者把一段可执行代码偷偷塞进你的网页，趁别人打开页面时帮他执行，比如偷偷读走别人存在浏览器里的东西；SQL 注入是往数据库查询语句里塞恶意内容，让数据库执行不该执行的操作。这两个是网页最常见的漏洞类型。「Skill」同上一条，是喂给 Claude Code 的一份操作说明，不是独立软件。",
      "opinion": "单文件 HTML/JS 小工具是直接公开挂在网上给别人用的，跑一次这个审查，能提前发现「用户输入直接塞进页面」这类容易被人利用的坏习惯，比自己瞪眼看代码靠谱。报告里标的问题是 AI 读代码猜出来的线索，不是 100% 确认的漏洞，最后还是要自己判断要不要改。📱 手机上：装的时候只用到 git 和 Node，Termux 里都有，审查靠 Claude Code 自己读代码分析，不涉及装不上的库，能用。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux",
          "steps": [
            { "text": "把仓库克隆到本地（GitHub 要走代理）：", "code": "https_proxy=http://127.0.0.1:7890 git clone https://github.com/cloudflare/security-audit-skill.git ~/security-audit-skill" },
            { "text": "把技能文件夹复制到 Claude Code 的技能目录：", "code": "mkdir -p ~/.claude/skills\nrm -rf ~/.claude/skills/security-audit\ncp -rL ~/security-audit-skill/skills/security-audit ~/.claude/skills/security-audit" },
            { "text": "确认文件在该在的地方：", "code": "ls ~/.claude/skills/security-audit/SKILL.md" }
          ],
          "done": "重新开一个 Claude Code 对话，让它「用 security-audit 技能审查这个项目」，它开始读代码、列问题，就是装成功了。"
        },
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "下载慢或失败就先开代理。",
          "steps": [
            { "text": "把仓库克隆到本地：", "code": "git clone https://github.com/cloudflare/security-audit-skill.git ~/security-audit-skill" },
            { "text": "用 PowerShell 把技能文件夹复制到 Claude Code 的技能目录：", "code": "mkdir ~/.claude/skills -Force\nRemove-Item -Recurse -Force ~/.claude/skills/security-audit -ErrorAction SilentlyContinue\nCopy-Item -Recurse ~/security-audit-skill/skills/security-audit ~/.claude/skills/security-audit" }
          ],
          "done": "重新开一个 Claude Code 对话，让它「用 security-audit 技能审查这个项目」，它开始读代码、列问题，就是装成功了。"
        }
      ],
      "url": "https://github.com/cloudflare/security-audit-skill"
    },
    {
      "emoji": "🛠",
      "repo": "jackwener/OpenCLI",
      "deploy": ["pc"],
      "title": "把网页变成命令行，还能操作你登录的 Chrome",
      "lang": "JavaScript",
      "stars": "33,166",
      "week": "1,558",
      "body": "OpenCLI 在 Chrome 装一个浏览器插件，配合本地一个小程序，让命令行或 AI agent 能操作你已经登录的真实浏览器——不用导出 Cookie、不用重新登录，就能帮你干像刷 Hacker News、查内容这类操作。它自带 170 多个网站的现成适配，没适配的网站也能用通用的「点击/填表/读取内容」命令操作。",
      "explain": "很多自动化脚本要先把登录 Cookie 导出来才能用你的账号访问网站，又麻烦又不安全。OpenCLI 的做法是直接接到你本来就开着、已经登录的 Chrome 上操作，相当于借你的手去点网页，不用把密码、Cookie 交出去。",
      "opinion": "给自己的 AI Agent 加一个「能看懂网页、还能操作已登录账号」的能力，比自己写爬虫脚本省事，适合做需要抓某个网站信息或自动操作网页的小工具，装好后日常用命令行调就行。📱 手机上：装不了，它靠 Chrome 浏览器插件桥接本地浏览器，Termux 没有这个环境，只能在电脑上用。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "intro": "下载慢或失败就先开代理。",
          "steps": [
            { "text": "装命令行工具（需要 Node.js 20.18.1 及以上）：", "code": "npm install -g @jackwener/opencli" },
            { "text": "装浏览器插件：官方入口是 opencli.info/download 的客户端应用，会帮你把插件装进 Chrome；打不开就去 Chrome 应用商店搜 OpenCLI 看能不能直接找到。" },
            { "text": "检查浏览器连接是否正常：", "code": "opencli doctor" },
            { "text": "试着跑一个内置命令：", "code": "opencli hackernews top --limit 5" }
          ],
          "done": "`opencli doctor` 显示浏览器已连接，`opencli hackernews top` 能正常打印出帖子列表，就是装好了。"
        }
      ],
      "url": "https://github.com/jackwener/OpenCLI"
    },
    {
      "emoji": "📚",
      "repo": "ryanhanwu/How-To-Ask-Questions-The-Smart-Way",
      "deploy": ["read"],
      "title": "《提问的智慧》中文版，学会怎么问技术问题",
      "stars": "36,198",
      "today": "4",
      "body": "这是黑客文化里一篇经典指南《How To Ask Questions The Smart Way》的中文翻译，教人在论坛、群里或者找人帮忙调试时，怎么把问题描述清楚，让别人（或 AI）更容易帮上忙，也讲了哪些问法容易被误解、绕远路。全文是一篇直接在 GitHub 上看的文档，分成「提问前」「怎么写问题」「怎么看懂回答」几部分。",
      "explain": "不需要特别解释，正文本身就是讲「怎么把问题问清楚」的方法，适合直接读。",
      "opinion": "不管是在网上求助还是跟 Claude Code 对话，把问题交代清楚（环境、报错原文、已经试过什么）都能少走弯路、少被来回追问细节；这篇算是把这套方法写透了，花十几分钟读一遍，以后调试、提问都用得上。📱 手机上：就是一篇网页文档，手机浏览器直接打开 GitHub 页面看就行。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开仓库主页直接读文档，里面有目录，想看哪部分点哪部分。" }
          ],
          "done": "读完「提问前」和「怎么写问题」两节，大概就知道怎么把问题说清楚了。"
        }
      ],
      "url": "https://github.com/ryanhanwu/How-To-Ask-Questions-The-Smart-Way"
    },
    {
      "emoji": "📚",
      "repo": "ruanyf/weekly",
      "deploy": ["read"],
      "title": "科技爱好者周刊，每周五更新的技术周报",
      "stars": "109,744",
      "today": "82",
      "body": "这是一份从 2018 年至今每周五更新的中文技术周刊，作者每期挑一批当周觉得值得分享的科技内容、工具、资讯打包成一篇文章，全部内容直接放在 GitHub 仓库里，按年月列出每一期，点进去就是对应那期的文档。已经出了四百多期，想找某个主题可以往期翻目录。",
      "explain": "不需要特别解释，就是一份按时间顺序整理的周报列表。",
      "opinion": "比起专门追某个话题的号，这种周刊式的信息源适合保持对技术圈子动态的大致了解，不用每天刷新闻，一周扫一期就行，顺手还能发现一些没听过的小工具；具体哪些内容有用需要自己挑着看，不是每期都踩得上点。📱 手机上：就是 GitHub 上的网页文档，手机浏览器直接打开看就行。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开仓库文档，按年月找到想看的期数（最新一期在列表最上面），点进去就是那期内容。" }
          ],
          "done": "能打开任意一期的页面正常显示内容，就是看对了。"
        }
      ],
      "url": "https://github.com/ruanyf/weekly"
    }
  ]
};
