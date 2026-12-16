DAILY_DATA["github/2026-12-16"] = {
  "date": "2026-12-16",
  "highlight": "今天最值得花几分钟试的是 `superpowers`——给 Claude Code 这类编程 Agent 装一套「先问清楚需求、写计划、再动手」的做事方法，一条命令就能装上。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "obra/superpowers",
      "deploy": ["phone", "pc"],
      "title": "给 Claude Code 等编程 Agent 装一套写代码的方法论",
      "lang": "Shell",
      "stars": "338,508",
      "today": "588",
      "body": "它给 Claude Code、Cursor、Codex 等十几种编程 Agent 装上一套固定的技能包：接到需求先头脑风暴问清楚，再写实现计划，然后用测试驱动开发的方式一步步做，还会找子 Agent 互相审查代码。装好之后会自动触发，不用每次手动提醒。",
      "explain": "`Agent Skill`（技能）就是给 AI 编程工具预装的一套「做事说明书」，装上后它会按固定流程走，不用每次重新教它。`测试驱动开发` 是先写测试、再写能让测试通过的代码，能少踩一些坑。",
      "opinion": "平时用 Claude Code 写东西，装这个等于给它定了规矩：先问清楚需求、写计划、再动手，比直接让它「随手写」更不容易返工，而且只对装了它的那个 Agent 生效，不影响别的项目。📱 手机上：安装命令就是在 Claude Code 里打一行指令，不涉及额外编译或 Python 库，大概率能用。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（都在 Claude Code 里操作，两边一样）",
          "intro": "打开你平时用的 Claude Code，直接输入下面的命令。",
          "steps": [
            { "text": "装官方插件市场里的 Superpowers：", "code": "/plugin install superpowers@claude-plugins-official", "after": "这条认不出来，就用下面它自己的市场装。" },
            { "text": "添加 Superpowers 自己的插件市场：", "code": "/plugin marketplace add obra/superpowers-marketplace" },
            { "text": "再装 Superpowers：", "code": "/plugin install superpowers@superpowers-marketplace" }
          ],
          "done": "装完后让 Claude Code 做点什么，它会先跟你头脑风暴确认需求、再写计划，跟平时不一样就是装成功了。"
        }
      ],
      "url": "https://github.com/obra/superpowers"
    },
    {
      "emoji": "🤖",
      "repo": "langbot-app/LangBot",
      "deploy": ["pc", "cloud"],
      "title": "接个机器人，让大模型在微信、QQ、飞书里跟人聊天",
      "lang": "Python",
      "stars": "25,044",
      "week": "5,036",
      "body": "LangBot 是个开源的 AI 聊天机器人框架，装好后能接到 QQ、微信、企业微信、飞书、钉钉、Discord、Telegram、Slack 等平台，支持接入 OpenAI、Claude、DeepSeek、通义千问、智谱等多家大模型，还能挂工作流和知识库。自带一键安装脚本，装完有个网页后台管理。",
      "explain": "`自托管` 意思是机器人程序跑在自己的电脑或服务器上，不是用别人现成的云服务，数据和配置都在自己手里。`工作流` 是把几个步骤（比如先查资料再回答）串起来让机器人照着做。",
      "opinion": "在做 LLM 应用和 Agent 的话，这个可以当一个现成的「聊天机器人外壳」：把能拿到的大模型接进去，照着它的工作流/插件机制改一改，比自己从头写一套接消息平台的代码省事。它依赖 `openai`、`anthropic` 这些 Python 库，装不上 Termux，只能放电脑或云服务器跑；文档没写明确支持国内某些模型，大概率得用「OpenAI 兼容接口」的方式接，需要自己试一下。📱 手机上：装不了，依赖链路里有 Termux 编译不过的库。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "一键脚本会自动配置好 Python 环境，不用自己先装 Python。",
          "steps": [
            { "text": "打开 PowerShell，跑一键安装脚本：", "code": "irm https://langbot.app/install.ps1 | iex", "after": "下载慢或失败就先开代理再试。" },
            { "text": "脚本跑完后，在浏览器打开后台地址 `http://localhost:5300`，照页面提示设置账号。" },
            { "text": "进后台「模型」设置里填入要用的大模型的 API Key（没有现成选项就选 OpenAI 兼容接口，把接口地址和 key 填进去）。" }
          ],
          "done": "能打开 http://localhost:5300 的后台页面，并在「模型」里保存一个模型配置，就算装成功。"
        }
      ],
      "url": "https://github.com/langbot-app/LangBot"
    },
    {
      "emoji": "🛠",
      "repo": "Niko1221/Strata",
      "deploy": ["pc"],
      "title": "在自己电脑上跑大模型的一键安装器",
      "lang": "C++",
      "stars": "64,245",
      "week": "6,857",
      "body": "Strata 是个本地跑大模型的工具，支持 NVIDIA、AMD、Intel Arc、Apple Silicon 等多种显卡，官方说法是消费级硬件就能跑，提供 Windows/Linux/Mac 安装包和一键安装脚本，不用注册账号，可以聊天、写代码、处理图片。目前版本号是 0.2.x，还没到 1.0，部分老显卡（比如 AMD RX 6800/6900）官方标的是「实验性支持」。",
      "explain": "「本地跑大模型」就是模型文件和计算都在自己的电脑上，不走网络、不用交 API 费用，但对电脑显卡要求比在线用高不少——没有独立显卡或显存太小，要么跑不起来，要么慢得没法用。",
      "opinion": "值不值得试主要看电脑有没有独立显卡：有 NVIDIA/AMD 独显可以装上试试本地模型是什么体验；完全没独显大概率卡顿甚至跑不起来，别抱太大期望。它还是早期版本，稳定性没保证，当个「玩一玩」的工具看待，别指望替代在线大模型 API。📱 手机上：官方只给了 Windows/Linux/Mac 桌面安装包，没有 Android/Termux 版本，装不了。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "steps": [
            { "text": "打开 PowerShell，跑安装脚本：", "code": "irm -TimeoutSec 120 https://github.com/Niko1221/Strata/releases/latest/download/install.ps1 | iex", "after": "不保证一次成功：下载慢或失败就先开代理再试；装的时候会根据显卡自动下载对应引擎，没独显或显卡太老可能装完也跑不起来。" },
            { "text": "打开新的终端窗口，启动程序：", "code": "strata launch" }
          ],
          "done": "能弹出 Strata 的聊天界面并正常回一句话，就算装成功；如果一直卡在下载引擎或直接报错，大概率是显卡不在支持列表里。"
        }
      ],
      "url": "https://github.com/Niko1221/Strata"
    },
    {
      "emoji": "🛠",
      "repo": "tt-a1i/archify",
      "deploy": ["phone", "pc"],
      "title": "把代码仓库或一个想法，直接画成一张能点的图",
      "lang": "JavaScript",
      "stars": "110,954",
      "week": "4,680",
      "body": "Archify 是个给 Claude Code、Cursor、Codex 这些编程 Agent 用的技能，跟 Agent 说一句话（比如「画一下这个项目的架构」），它就会生成一张可以点来点去的交互图，还能导出成图片、PDF 或视频。官方说支持 10 种图表类型，输出是一个单独的 HTML 文件，不需要装任何东西就能直接在浏览器打开。",
      "explain": "这里的 `Agent Skill` 跟上面的 Superpowers 是同一类东西，是给编程 Agent 装的一个「附加本领」，让它多会一招「画图」。",
      "opinion": "平时做的项目基本都是单文件 HTML，这个工具产出的东西刚好也是单文件 HTML，直接丢进浏览器就能看，风格挺搭。理代码结构或者理一个新想法时可以用它生成一张图，比光靠文字描述直观；导出 PDF/视频这些花哨功能好不好用不确定，建议先只用默认的网页图。📱 手机上：核心是个零依赖的 Node 命令行工具，Termux 里的 Node 大概率能跑；导出视频/PDF 之类的功能在手机上不保证。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（都在 Claude Code 里操作，两边一样）",
          "steps": [
            { "text": "打开 Claude Code，输入下面这行命令把 Archify 装成技能：", "code": "https_proxy=http://127.0.0.1:7890 npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent claude-code --global --copy --yes", "after": "不保证一次成功，报错或卡住就重试一次；电脑上这条不用加前面的 `https_proxy=`。" },
            { "text": "装完后直接跟 Claude Code 说一句类似「用 Archify 画一下这个项目的架构图」，看它能不能生成。" }
          ],
          "done": "Claude Code 回复里给出一个 HTML 文件路径，打开能看到一张能点的图，就算装成功。"
        }
      ],
      "url": "https://github.com/tt-a1i/archify"
    },
    {
      "emoji": "🎨",
      "repo": "lxgw/LxgwWenKai",
      "deploy": ["phone", "pc"],
      "title": "一款免费可商用的开源中文楷体字体",
      "stars": "27,539",
      "today": "13",
      "body": "霞鹜文楷是基于日本 Klee One 字体改出来的开源中文字体，偏手写楷体风格，遵循 OFL 开源字体许可，能免费用在自己的网站和项目里（但不能把字体文件单独拿去卖）。GitHub 上有 TTF 格式的成品文件可以直接下载。",
      "explain": "`OFL`（开源字体许可）是专门给字体用的开源协议，意思是这个字体可以免费用、免费改、放进自己的产品里，只是不能单独把字体文件拿出来卖钱。",
      "opinion": "自己的网站现在用的大概率是系统默认字体，换一套好看点的楷体，成本就是下载一个文件、改几行 CSS，几分钟的事，能让页面看起来精致不少；纯粹锦上添花，不换也完全没问题。📱 手机上：字体文件在哪都能下载，但真要用到网页上还是得改 CSS 代码，建议在电脑上弄。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            { "text": "打开 [Release 页面](https://github.com/lxgw/LxgwWenKai/releases) 下载最新版的 TTF 字体文件。" },
            { "text": "把下载好的 .ttf 文件放进网站项目的文件夹里（比如 fonts/ 目录），在 CSS 里加一段声明：", "code": "@font-face {\n  font-family: \"LXGW WenKai\";\n  src: url(\"fonts/LXGWWenKai-Regular.ttf\");\n}\nbody { font-family: \"LXGW WenKai\", sans-serif; }" }
          ],
          "done": "改完刷新网页，正文变成楷体风格，就说明用上了。"
        }
      ],
      "url": "https://github.com/lxgw/LxgwWenKai"
    }
  ]
};
