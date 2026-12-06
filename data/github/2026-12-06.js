DAILY_DATA["github/2026-12-06"] = {
  "date": "2026-12-06",
  "highlight": "今天最值得动手试的是 `AstrBotDevs/AstrBot`——开源的AI机器人框架，能把DeepSeek、豆包这类大模型接到QQ、飞书、Telegram等平台上，直接拿来当自己的Agent试验场，比从零写消息收发省事不少。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "AstrBotDevs/AstrBot",
      "deploy": ["pc", "cloud"],
      "title": "开源机器人框架，把大模型接进QQ、飞书、Telegram",
      "lang": "Python",
      "stars": "47,983",
      "today": "40",
      "body": "AstrBot 是一个开源的 AI Agent 聊天机器人平台，能接入QQ、微信公众号、企业微信、飞书、钉钉、Telegram、Discord等近十种即时通讯渠道。LLM后端支持OpenAI、Anthropic、Google Gemini、DeepSeek、智谱等，也能接Ollama等本地模型。项目还提供插件系统、MCP支持和Web管理后台。",
      "explain": "MCP 是让 AI 连接外部工具（比如查天气、读文件、发消息）的通用接口，装了支持 MCP 的插件，机器人就能多一项本事。「即时通讯平台」说的是QQ、微信、Telegram这类聊天软件，AstrBot 相当于给这些软件装了个能和大模型对话的「大脑」。",
      "opinion": "你平时是自己写代码调豆包、DeepSeek的API做工具，这个项目可以当成现成的「机器人骨架」：配好API key和要接的聊天平台，就能快速搭出一个能聊天、带插件的Agent，省掉自己从零搭消息收发和会话管理的功夫。真要深入定制插件还是要看代码，不是点点点就能用，但拿来练手或者先跑一个能用的雏形很值。📱 手机上：安装脚本要 Python 3.12 以上环境并用 uv 管理，Termux 里能不能装全起来不保证，建议先用电脑或云服务器跑。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "装的时候要连 GitHub，卡住或报错就先打开代理软件再重试。",
          "steps": [
            { "text": "打开 PowerShell（开始菜单搜索「PowerShell」），运行安装脚本：", "code": "irm https://docs.astrbot.app/install.ps1 | iex", "after": "脚本会自动装好需要的 Python/uv 环境，不用你提前装。" },
            { "text": "装完后按终端提示启动 AstrBot，打开它给出的管理后台网址，照提示填入要用的大模型 API key（可以填豆包/DeepSeek等兼容OpenAI接口的服务）和想接入的聊天平台的token。" }
          ],
          "done": "能打开终端提示的管理后台网址，看到 AstrBot 的控制面板，就是装好了。"
        },
        {
          "title": "安装步骤 · ☁️ 云服务器（Linux）",
          "intro": "想让机器人24小时在线，就放云服务器上跑，步骤和电脑上差不多。",
          "steps": [
            { "text": "SSH登录服务器后执行：", "code": "curl -fsSL https://docs.astrbot.app/install.sh | bash", "after": "这是服务器自己连网下载，用服务器所在的网络环境就行，别套用手机上那个127.0.0.1:7890的代理（服务器连不到你手机）。" }
          ],
          "done": "终端没报错，并且能在浏览器里打开「服务器IP:端口」看到管理后台（记得先在服务器的安全组/防火墙放通这个端口），就是装好了。"
        }
      ],
      "url": "https://github.com/AstrBotDevs/AstrBot"
    },
    {
      "emoji": "🤖",
      "repo": "Niko1221/Strata",
      "deploy": ["pc"],
      "title": "在自己电脑上跑开源大模型，还带兼容ChatGPT的接口",
      "lang": "C++",
      "stars": "51,996",
      "today": "804",
      "body": "Strata 是一个开源的本地AI运行工具，能在Windows/Linux/macOS上跑大语言模型、聊天、写代码、处理图片，不需要注册账号。它提供桌面应用（可视化聊天、文件管理）和终端版两种用法，首次启动会自动联网下载适合你显卡的推理引擎和模型。",
      "explain": "「本地运行大模型」是说这些AI直接在你自己的电脑上算，不用联网给别人的服务器发数据，也不花钱买API额度，但前提是电脑要有够用的独立显卡，显卡越弱能跑的模型就越小。项目还提供「OpenAI/Anthropic兼容的接口」，意思是装好之后，你平时写的调用ChatGPT/Claude接口的代码，稍微改个地址就能指向这个本地模型来测试，不用一直烧真的API额度。",
      "opinion": "如果你的Windows台式机上有独立显卡（NVIDIA或AMD都行），这个挺适合拿来练手：先在本地跑一个小模型，试试提示词和接口怎么写，调通了再接真正的豆包/DeepSeek省着用API额度；没有独立显卡或者只有集成显卡的话，大模型基本跑不动，装了也没意义，建议先确认一下电脑配置。📱 手机上：它是桌面安装包/终端二进制，不是给Termux这种命令行环境用的，装不上。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "有图形界面的桌面版和命令行的终端版两种装法，先看桌面版够不够用。",
          "steps": [
            { "text": "图形界面版：打开 https://github.com/Niko1221/Strata/releases ，下载对应 Windows 的安装包", "after": "双击下载好的安装包，照提示装好，打开后是一个可以聊天、管理文件的桌面应用。" },
            { "text": "命令行版：打开 PowerShell（开始菜单搜索「PowerShell」），运行：", "code": "irm -TimeoutSec 120 https://github.com/Niko1221/Strata/releases/latest/download/install.ps1 | iex", "after": "如果这条命令卡住或报错，先打开你电脑上的代理软件再重试，因为它要连GitHub下载安装脚本。" },
            { "text": "命令行版装完后，开一个新的终端窗口，运行：", "code": "strata launch", "after": "第一次运行会提示你选一个模型下载，选个和你显卡匹配、体积别太大的就行。" }
          ],
          "done": "桌面版打开后能看到聊天界面；命令行版运行 strata launch 后能正常进入模型下载/启动流程并开始聊天，就是装好了。"
        }
      ],
      "url": "https://github.com/Niko1221/Strata"
    },
    {
      "emoji": "🤖",
      "repo": "mattpocock/skills",
      "deploy": ["phone", "pc"],
      "title": "给Claude Code装一套现成的工程技能包",
      "lang": "Shell",
      "stars": "340,484",
      "today": "1,125",
      "body": "这是程序员 Matt Pocock 开源的 Claude Code / Codex 等编码 Agent 技能合集，把他自己平时用的技能目录整理发出来，叫「Skills for Real Engineers」。包含需求澄清、测试驱动开发（TDD）、分阶段调试、代码review、架构优化等一整套技能，装好后一条命令就能跑这些流程。",
      "explain": "「技能（Skills）」是给Claude Code这类编码Agent加的一套专门套路，比如告诉它「遇到bug先按这几步排查」「写代码前先按这个流程问清楚需求」，相当于给AI配了一本工作手册，让它按统一的套路干活，而不是每次都临时发挥。",
      "opinion": "你平时已经在用Claude Code写代码，装这套技能包基本零成本——一条命令装完，用得上就用，用不上也不碍事。里面「grill-me」那种先追问需求、「tdd」测试驱动开发的技能，拿来规范自己写代码的流程挺实用，值得试一下。📱 手机上：装的是Claude Code插件，就是跑个命令行命令，Termux里能装。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑",
          "intro": "命令两边一样，在你平时跑 Claude Code 的终端里执行。",
          "steps": [
            { "text": "安装技能包：", "code": "claude plugin install mattpocock-skills@claude-plugins-official", "after": "这条命令如果要连GitHub且很慢或失败，Termux里就在命令前加 https_proxy=http://127.0.0.1:7890 ，电脑上就先打开代理软件再重试。装好后它会自动更新，不用手动升级。" },
            { "text": "在要用的项目仓库目录下，跑一次初始化（每个仓库只需跑一次）：", "code": "/setup-matt-pocock-skills", "after": "它会问你用什么issue跟踪工具、分诊标签、文档存放位置之类的问题，照实际情况答，不确定就选默认。" }
          ],
          "done": "在 Claude Code 里输入 / 时，能联想出 grill-me、tdd、research 这些技能名字，就是装好了。"
        }
      ],
      "url": "https://github.com/mattpocock/skills"
    },
    {
      "emoji": "🎨",
      "repo": "lxgw/LxgwWenKai",
      "deploy": ["pc"],
      "title": "一款免费可商用的开源中文楷体字体",
      "lang": "Python",
      "stars": "27,390",
      "today": "26",
      "body": "霞鹜文楷（LXGW WenKai）是基于日本FONTWORKS旗下Klee One衍生的开源中文楷体，作者补全了简繁常用汉字，还有屏幕阅读版、等宽版等好几个衍生版本。用的是SIL Open Font License开源协议，个人和商用都能免费用，能修改和二次分发，但不能把字体单独卖钱。",
      "explain": "「楷体」是一种笔画带点手写味、不是方方正正印刷体的中文字体，常用在标题、引言这类想显得柔和一点的地方。「开源字体」意味着这个字体文件可以随便下载、嵌进自己的网页或软件里用，不用像买的字体那样担心版权问题。",
      "opinion": "你做的网页项目都是单文件HTML，换一套好看的中文字体基本就是扒个字体文件、改一行CSS的事。拿来给标题或者想好看一点的页面换个字体试试挺值得，不费什么功夫；日常写代码、看文档用不着换字体，别为了这个折腾系统字体。📱 手机上：字体文件本身能下到手机上，但装进系统字体、调网页效果这种事在电脑上弄更方便，也更容易看清效果。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            { "text": "打开 https://github.com/lxgw/LxgwWenKai/releases ，下载一个字重的 TTF 文件", "after": "不确定选哪个就选名字里带「Regular」的常规版；下载慢的话先开代理。" },
            { "text": "装进系统字体：双击下载好的 .ttf 文件，点「安装」。" },
            { "text": "要在自己做的网页里用，就把字体文件放进项目文件夹，在CSS里用 @font-face 指向这个文件，再在想要的元素上写 font-family 引用它的字体名。" }
          ],
          "done": "系统字体列表里能搜到「霞鹜文楷」，或者你改过CSS的网页上中文显示变成了这个字体，就是弄好了。"
        }
      ],
      "url": "https://github.com/lxgw/LxgwWenKai"
    },
    {
      "emoji": "📚",
      "repo": "forthespada/CS-Books",
      "deploy": ["read"],
      "title": "程序员整理的1000多本计算机电子书合集",
      "stars": "28,193",
      "today": "15",
      "body": "CS-Books 是个人维护的计算机书籍合集仓库，收了1000多本书，涵盖C/C++、Java、Python、数据结构与算法、操作系统、数据库、前端、设计模式等方向，另外还有校招社招的面经资料。多数书放在百度云盘，附有提取码。",
      "explain": "「面经」是找工作面试完之后别人写的面试经历和被问到的题目，参考别人踩过的坑。「提取码」是百度网盘用来验证身份的一段小密码，和下载链接一起复制粘贴进去就行，少了它打不开链接。",
      "opinion": "你在学Python，这里面「Python书籍」「数据结构与算法」这两类正好用得上，缺一本参考书或者想换本风格顺眼的教材时翻翻挺方便；但它只是书单，不会告诉你该看哪本、按什么顺序看，得自己挑，别指望照单全收。📱 手机上：这就是个网页目录，手机浏览器打开照样能点链接、能搜索，没有安装这一步。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "intro": "这是书单和网盘链接的合集，不是软件，直接打开网页找书就行。",
          "steps": [
            { "text": "打开 https://github.com/forthespada/CS-Books ，按需要翻到对应分类（比如「03、Python」），点书名对应的百度云链接，提取码写在旁边一起复制。" },
            { "text": "找具体某本书，直接在网页里按 Ctrl+F 搜书名，比翻目录快。" },
            { "text": "百度云打不开的话，仓库里也放了码云（Gitee）和GitCode镜像，去README顶部找链接。" }
          ],
          "done": "点开某本书的网盘链接能看到文件，就说明找到了。"
        }
      ],
      "url": "https://github.com/forthespada/CS-Books"
    }
  ]
};
