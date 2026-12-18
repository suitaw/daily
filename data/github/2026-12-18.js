DAILY_DATA["github/2026-12-18"] = {
  "date": "2026-12-18",
  "highlight": "今天最省事、立刻有用的是 `immersive-translate`——装好浏览器扩展，打开英文网页自动出中文对照，看英文 README、文档不用再来回切翻译软件；对 AI Agent 感兴趣的话再看看 `hermes-agent`，一个会自己总结技能、能接进 Telegram/Discord 的开源智能助理。",
  "items": [
    {
      "emoji": "🛠",
      "repo": "immersive-translate/immersive-translate",
      "deploy": ["phone", "pc"],
      "title": "浏览器扩展，打开英文网页自动出中文对照",
      "stars": "20.0k",
      "body": "沉浸式翻译是一款浏览器扩展，打开英文网页会自动在原文下面加一行中文翻译，原文和译文对照着看；除了普通网页，还能翻译 PDF（尽量保持排版）、EPUB 电子书、网页视频的双语字幕，划词也能单独翻译一段。它不是完全开源的项目，仓库里放的是正式版安装包和问题反馈，基础翻译功能免费，部分进阶功能要开通付费版。",
      "explain": "「双语对照」就是原文和翻译都留着，一行一行对着看，比直接整页替换成中文更容易核对翻译准不准；PDF 翻译时它会想办法把原来的排版（分栏、图片位置）保留下来，不是简单转成一堆没格式的文字。",
      "opinion": "你经常要看英文的 GitHub 仓库主页、API 文档，装一个这种翻译扩展能省掉来回复制粘贴去翻译软件的功夫，打开就有中文对照，看不懂的地方扫一眼译文就行；基础的网页翻译免费用就够，没必要为了小进阶功能特地开通付费版。📱 手机上：Chrome、Edge 安卓版都不支持装这类通用扩展，但 Firefox 安卓版可以装，装好之后要用 Firefox 浏览网页才会生效。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Chrome / Edge）",
          "steps": [
            { "text": "打开 Chrome 应用商店页面，点「添加至 Chrome」：", "code": "https://chromewebstore.google.com/detail/immersive-translate-trans/bpoadfkcbjbfhfodiogcnhhhpibjhbnh" },
            { "text": "Edge 用户也能用这个链接装；如果提示「只能安装微软商店的扩展」，去 Edge 设置的「扩展」页面打开「允许来自其他商店的扩展」开关，再重新点一次上面的链接。" }
          ],
          "done": "浏览器右上角出现沉浸式翻译的图标，打开一个英文网页能自动出现中文对照，就是装好了。"
        },
        {
          "title": "安装步骤 · 📱 手机（Firefox 安卓版）",
          "steps": [
            { "text": "手机上装 Firefox 浏览器（必须是 Firefox，系统自带浏览器不行），打开这个扩展页面：", "code": "https://addons.mozilla.org/android/addon/immersive-translate/" },
            { "text": "点「添加到 Firefox」安装。" }
          ],
          "done": "用 Firefox 打开一个英文网页，能看到下面多出一行中文翻译，就是装好了。"
        }
      ],
      "url": "https://github.com/immersive-translate/immersive-translate"
    },
    {
      "emoji": "🤖",
      "repo": "NousResearch/hermes-agent",
      "deploy": ["pc", "cloud"],
      "title": "会自己总结技能、能接进Telegram等聊天软件的AI助理",
      "lang": "Python",
      "stars": "273,941",
      "week": "4,257",
      "body": "Hermes Agent 是 Nous Research 开源的一个「自我进化」AI 助理：跑完复杂任务后，它会自己把做法总结成一条「技能」，以后遇到类似任务直接调用、用的过程里还会不断改进这条技能；它还会定期把值得记住的信息存进长期记忆，下次对话能接着认得你。除了命令行终端，它还有个「网关」进程，能接进 Telegram、Discord、Slack、WhatsApp、Signal 这几个聊天软件，官方说法是本地电脑、几美元一个月的云主机、或者无服务器平台都能跑。",
      "explain": "这里的「技能」不是写死的固定功能，是它自己在做事过程里总结、还会越用越改进的一份「做事笔记」，这点和纯「记忆库」工具不一样——Hermes 是一整个能跑任务、能接聊天软件的完整助理，记忆只是它的一部分。「网关」就是把它接到聊天软件上的那个桥接程序，接好之后在 Telegram 等软件里发消息就能跟它对话。",
      "opinion": "如果你对「怎么搭一个会自己总结经验、还能接进聊天软件的 Agent」感兴趣，这个项目的思路值得翻一翻，装在便宜的云主机上长期跑也不贵；但它不是免费的——要么登录官方 Nous Portal 订阅套餐，要么自己接一个有额度的大模型 API「自带钥匙」，没有不花钱就能用的选项，装之前先想清楚这笔开销。📱 手机上：官方文档提到有给安卓 Termux 用的安装包，但原话写的是「目前跑得不稳定」，这次先不建议在手机上装，等它稳定了再说。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 / ☁️ 云服务器",
          "intro": "下面命令在 Linux、macOS、或 Windows 的 WSL 里都能跑；装到云主机上用同一套命令。",
          "steps": [
            { "text": "跑官方安装脚本：", "code": "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash" },
            { "text": "让新装的命令生效：", "code": "source ~/.bashrc", "after": "用的是 zsh 就换成 `source ~/.zshrc`。" },
            { "text": "跑设置向导，选你要用的模型（Nous Portal 订阅、OpenRouter、OpenAI 或者自己的接口地址）：", "code": "hermes setup" },
            { "text": "开始跟它对话：", "code": "hermes" },
            { "text": "（可选）想接进 Telegram 等聊天软件，再配一下网关：", "code": "hermes gateway setup\nhermes gateway start" }
          ],
          "done": "`hermes` 能正常打开对话界面，选好的模型有回复，就是装成功了；接了网关的话，在对应的聊天软件里发消息能收到它的回复。"
        }
      ],
      "url": "https://github.com/NousResearch/hermes-agent"
    },
    {
      "emoji": "🤖",
      "repo": "MiniMax-AI/minimax-code",
      "deploy": ["pc"],
      "title": "开源的Claude Code平替，能换成自己的大模型API跑",
      "lang": "TypeScript",
      "stars": "3,764",
      "week": "940",
      "body": "MiniMax Code（命令行叫 `mcode`）是 MiniMax 公司开源的终端编程 Agent，用法和 Claude Code 很像——在项目目录里跑起来，让它读代码、改代码、跑测试。官方技术报告里说，用的 token 数比 Claude Code 少 57%、同时保持差不多的效果，这是官方自测的数据，没有第三方验证过。除了登录 MiniMax 自己的账号，它也支持「自带钥匙」接别的大模型，只要是 OpenAI 兼容接口格式都能接。",
      "explain": "「自带钥匙」（BYOK）就是不用它家账号，拿你自己已经有的大模型 API Key 接进去用；「OpenAI 兼容接口」是不少大模型平台都支持的一种标准调用格式，意思是只要平台提供这种格式的接口地址，这类工具就能直接接上，不用改代码。",
      "opinion": "你平时用 Claude Code 写代码，这个可以当一个「换引擎」的实验：用「自带钥匙」把它接到你平时用的大模型 API 上，花的是那个模型本身的调用费用，能直观对比一下效果和花费差多少；官方「省 token」的数据没有独立验证过，别全信，自己试了才知道好不好用。📱 手机上：不确定——装的时候要编译 `better-sqlite3` 这个原生组件，手机 Termux 上能不能编译成功没有把握，建议先在电脑上装。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "下面走「自带钥匙」接自己已有的大模型 API 这条路，不用折腾 MiniMax 账号登录。",
          "steps": [
            { "text": "打开 PowerShell，跑安装脚本：", "code": "irm https://filecdn.minimax.chat/public/install.ps1 | iex", "after": "下载慢或失败就先开代理。" },
            { "text": "重新开一个终端窗口，确认装好了：", "code": "mcode --version" },
            { "text": "把你的大模型 API Key 设成环境变量（换成你自己的 key）：", "code": "$env:MCODE_PROVIDER_API_KEY=\"你的key\"" },
            { "text": "把这个 key 接成一个自定义供应商（base-url、模型名换成你要用的那个大模型平台文档里给的地址和模型名）：", "code": "mcode provider add --name my-provider --base-url https://你的大模型平台/v1 --api-format openai-completions --model 你的模型名 --api-key-env MCODE_PROVIDER_API_KEY --use" },
            { "text": "进项目目录，打开交互界面：", "code": "cd 你的项目目录\nmcode" }
          ],
          "done": "`mcode` 打开后界面里显示的模型是你刚配的那个，输入一句任务它能开始读代码、动手改，就是装成功了；如果 `provider add` 那步报测试失败，大概率是 base-url 或模型名填错了，去对应平台文档核对。"
        }
      ],
      "url": "https://github.com/MiniMax-AI/minimax-code"
    },
    {
      "emoji": "🛠",
      "repo": "mattpocock/skills",
      "deploy": ["phone", "pc"],
      "title": "给Claude Code装一套「先写规格、测试驱动」的工程流程技能",
      "lang": "Shell",
      "stars": "350,840",
      "today": "1,347",
      "body": "这是给 Claude Code 等编程 Agent 用的一套工程方法技能包，作者把自己日常用的流程打包开源：接到需求先写清楚「规格」（spec）说明要做成什么样，再按测试驱动开发的方式一步步实现，改完还有专门的代码审查和「诊断 bug」技能。装的时候有个 `ask-matt` 技能相当于路由器，告诉它要干什么，它会建议该用哪个具体技能。除了 Claude Code，也支持 Codex、GitHub Copilot、Gemini CLI 等其他编程 Agent。",
      "explain": "「规格」（spec）就是动手写代码之前，先用文字把「做完应该是什么样」定下来，后面写的代码和测试都对着这份说明走，不容易做着做着就跑偏；这和之前介绍过的几个「少写代码」「先问清楚需求」的技能是同一类思路，只是这套更强调「先写规格、再测试驱动」这一步。",
      "opinion": "你平时已经在用 Claude Code 写代码，这套技能更适合碰到稍微大一点、容易做到一半跑偏的任务时用——先用 `/to-spec` 把要做的事写清楚，再用 `/implement-spec` 一步步实现，比直接让它「随手写」更不容易返工；不用一次装全部，先挑 `to-spec`、`tdd`、`code-review` 这几个用熟了再加别的。📱 手机上：装的命令和桌面端完全一样，就是在 Claude Code 里跑一条命令，不涉及额外编译，大概率能用。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（都在 Claude Code 里跑，命令一样）",
          "steps": [
            { "text": "打开 Claude Code，装这套技能：", "code": "claude plugin install mattpocock-skills@claude-plugins-official" },
            { "text": "每个项目第一次用之前，跑一次初始化：", "code": "/setup-matt-pocock-skills" }
          ],
          "done": "跑完初始化没报错，输入 `/to-spec` 之类的命令它有反应，就是装好了。"
        }
      ],
      "url": "https://github.com/mattpocock/skills"
    }
  ]
};
