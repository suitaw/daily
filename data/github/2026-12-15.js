DAILY_DATA["github/2026-12-15"] = {
  "date": "2026-12-15",
  "highlight": "今天最值得花几分钟试的是 icm-architect —— 一个 Claude Code 技能，能把乱糟糟的项目文件夹或者一堆想法自动整理成按编号排列的目录结构，装的时候就是几份文件扔进技能目录，手机电脑都能用。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "RinDig/icm-architect",
      "deploy": ["phone", "pc"],
      "title": "给 AI 编程助手的技能：把乱项目整理成按编号排列的文件夹",
      "lang": "Python",
      "stars": "12,405",
      "week": "4,326",
      "body": "icm-architect 是给 Claude Code、Codex 这类能读写文件的 AI 助手用的技能包。装上之后，跟它说一句「把这个项目结构化」，它会把流程拆成一个个按数字编号的文件夹，每一步该做什么、留什么状态都用普通 Markdown 文件记下来，不用写任何编排代码。它还能反过来审计一个乱糟糟的旧文件夹，先分类再给出整理方案，点头了才真的搬动文件。",
      "explain": "这里说的「Agent」就是能自己执行命令、改文件的 AI 助手，Claude Code 是其中一种。「技能」（Skill）是喂给它的一份做事说明书，装上后它按这份说明的风格干活。这个技能的思路是：与其写代码去指挥多个 AI 分工，不如靠文件夹顺序本身就能看懂该先做什么、后做什么——打开文件夹就知道进度到哪了。",
      "opinion": "如果习惯让 Claude Code 帮着管一堆小项目或者整理笔记，这个技能能省掉自己想目录结构的功夫，装上后让它帮你搭个新项目框架，或者把一个乱的文件夹理顺，都是一句话的事。不是非装不可，但零成本、随时能卸，闲着可以试试。📱 手机上：能装——它就是几份 Markdown 文件放进 Claude Code 的技能目录，不涉及要编译的东西，手机上的 Claude Code 一样能读。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux（Claude Code 里装）",
          "steps": [
            { "text": "把技能仓库克隆到 Claude Code 的全局技能目录（文件夹名必须保持 icm-architect）：", "code": "https_proxy=http://127.0.0.1:7890 git clone https://github.com/RinDig/icm-architect ~/.claude/skills/icm-architect" },
            { "text": "重新打开一个 Claude Code 会话，让技能生效。" },
            { "text": "跟它说一句「ICM this」或「帮我把这个项目结构化」试试。" }
          ],
          "done": "Claude Code 照着编号文件夹的样子帮你搭目录，或者给出整理旧文件夹的方案，就是装对了。"
        },
        {
          "title": "安装步骤 · 💻 电脑（Windows，用法一样）",
          "steps": [
            { "text": "在 PowerShell 里把技能仓库克隆到 Claude Code 的全局技能目录：", "code": "git clone https://github.com/RinDig/icm-architect $env:USERPROFILE\\.claude\\skills\\icm-architect", "after": "下载慢或失败就先开代理" },
            { "text": "重新打开一个 Claude Code 会话，跟它说「ICM this」试试。" }
          ],
          "done": "同上，它能按编号文件夹的样子给你搭目录就算装好了。"
        }
      ],
      "url": "https://github.com/RinDig/icm-architect"
    },
    {
      "emoji": "🤖",
      "repo": "AstrBotDevs/AstrBot",
      "deploy": ["pc", "cloud"],
      "title": "开源聊天机器人框架，自己接大模型和QQ/Telegram等平台",
      "lang": "Python",
      "stars": "24,754",
      "today": "356",
      "body": "AstrBot 是一套开源的 AI 聊天机器人框架，装起来之后能接 QQ、微信公众号、Telegram、飞书、钉钉、Slack、Discord 等十几个即时通讯平台，背后换上任意一家大模型的 API，带插件市场和网页管理面板。官方支持的国内模型包括 DeepSeek、智谱、月之暗面、阿里云百炼等，没有单独列出豆包，但支持接「自定义 OpenAI 兼容接口」，理论上能把兼容端点接进去，具体好不好用没有验证。",
      "explain": "「Agent 框架」就是搭积木的底座，自己不聊天，负责把「一条消息进来 → 查资料/调工具 → 大模型想该说什么 → 发出去」这条链路串起来，只要把模型的钥匙（API Key）和要接的平台填进去就行。插件市场则是别人写好的现成功能，比如天气查询、画图，装上就能用，不用自己写代码。",
      "opinion": "想做一个 7x24 小时挂在后台、能被微信/Telegram 直接找到的 AI 机器人，这个比自己从零写一套消息收发加调模型的代码省事得多，面板里点点就能换模型、装插件。缺点是项目偏重（依赖一大堆），电脑上先跑起来试试聊天效果，真要长期挂着最好放云服务器用 Docker 跑，别占着自己电脑。📱 手机上：装不上——它直接依赖 openai、anthropic 这两个 Python SDK，而这两个 SDK 需要编译 jiter 这个原生扩展，Termux 里编译不过，只能放电脑或云服务器。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑先试（Windows）",
          "steps": [
            { "text": "打开 PowerShell，跑官方一键安装脚本：", "code": "irm https://docs.astrbot.app/install.ps1 | iex", "after": "下载慢或失败就先开代理" },
            { "text": "装完脚本会自动把 AstrBot 跑起来，浏览器打开管理面板：", "code": "http://localhost:6185" },
            { "text": "首次进面板按提示设置管理员账号密码，再在「模型」里填上一个大模型的 API Key，绑定一个 IM 平台就能聊天了。" }
          ],
          "done": "浏览器能打开 http://localhost:6185 的管理面板，设置好账号就是装成功了。"
        },
        {
          "title": "安装步骤 · ☁️ 云服务器 24 小时跑（Docker）",
          "intro": "需要已经有一台装了 Docker 的云服务器，细节以官方文档为准：https://docs.astrbot.app/deploy/astrbot/docker.html",
          "steps": [
            { "text": "克隆仓库：", "code": "git clone https://github.com/AstrBotDevs/AstrBot && cd AstrBot" },
            { "text": "用自带的 compose 文件启动：", "code": "docker compose up -d" },
            { "text": "浏览器打开服务器的 6185 端口（例如 http://你的服务器IP:6185），按提示设置管理员账号密码。" }
          ],
          "done": "能在浏览器里打开服务器 6185 端口的管理面板，就是跑起来了。"
        }
      ],
      "url": "https://github.com/AstrBotDevs/AstrBot"
    },
    {
      "emoji": "🛠",
      "repo": "xifangczy/cat-catch",
      "deploy": ["phone", "pc"],
      "title": "浏览器扩展，一键嗅探网页里的视频/音频等资源链接",
      "lang": "JavaScript",
      "stars": "23,641",
      "today": "30",
      "body": "猫抓（cat-catch）是一款浏览器扩展，装上后能自动列出当前网页加载的图片、音频、视频、m3u8 流媒体等资源的直链，方便挑想要的那个单独保存。数据全在本地处理，不会上传到任何服务器。作者提醒用它下载内容前要确认自己有权这么做。",
      "explain": "m3u8 是很多在线视频网站用的一种「分段播放列表」格式，普通右键另存经常存不到完整视频，就是因为真正的视频被切成了很多小段，这个扩展能帮你把这些分段链接找出来。",
      "opinion": "做东西需要抓素材、或者单纯想保存某个网页上的图片视频时，这种资源嗅探扩展比手动翻网页源代码省事很多，装一次常驻在浏览器里，要用的时候点一下图标看列表就行。免费、不用注册，顺手的小工具。📱 手机上：能装——它在 Edge 浏览器的安卓版商店里有，装好在 Edge 里就能用；其他安卓浏览器（Kiwi、Via 等）官方没提供，能不能装不保证。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机（Edge 浏览器）",
          "steps": [
            { "text": "手机上装 Edge 浏览器（如果还没装），打开扩展页面地址：", "code": "https://microsoftedge.microsoft.com/addons/detail/oohmdefbjalncfplafanlagojlakmjci" },
            { "text": "点「获取」安装扩展。" }
          ],
          "done": "打开一个有视频的网页，点一下 Edge 工具栏里猫抓的图标，能看到资源列表就是装好了。"
        },
        {
          "title": "安装步骤 · 💻 电脑（Chrome/Edge/Firefox）",
          "steps": [
            { "text": "Chrome 商店地址：", "code": "https://chromewebstore.google.com/detail/cat-catch/jfedfbgedapdagkghmgibemcoggfppbb" },
            { "text": "Firefox 商店地址：", "code": "https://addons.mozilla.org/addon/cat-catch/", "after": "国区网络打不开商店属正常，可以从 GitHub Releases 下载 crx/xpi 文件手动拖进扩展页安装" }
          ],
          "done": "打开一个有视频的网页，点工具栏图标能看到资源列表就是装好了。"
        }
      ],
      "url": "https://github.com/xifangczy/cat-catch"
    },
    {
      "emoji": "🛠",
      "repo": "hiroi-sora/Umi-OCR",
      "deploy": ["pc"],
      "title": "离线免费OCR工具，扫描版PDF/图片一键转可搜索文字",
      "lang": "Python",
      "stars": "49,448",
      "today": "26",
      "body": "Umi-OCR 是一款免费开源、完全离线的文字识别（OCR）软件，支持截图识别、批量导入图片、PDF/电子书文档识别，能把扫描版 PDF 转成可搜索、可复制文字的双层 PDF，还能识别二维码、条形码和公式。Windows 下载解压就能跑，不用联网也不用注册账号。",
      "explain": "「扫描版 PDF」本质上是一堆图片拼成的文件，里面的字是画出来的，不是真正的文字，所以不能直接复制、搜索。OCR（光学字符识别）就是让电脑「看图认字」，把这些图片里的字重新识别成能选中、能搜索的文本，Umi-OCR 做完之后能直接输出一份文字和原图叠在一起的双层 PDF。",
      "opinion": "手头有扫描件教材或者没有文字层的 PDF，想复制里面的句子、或者喂给 AI 当资料用，这个工具能直接把图转成能选中的文字，而且全程离线、不传到网上，速度和隐私都比在线 OCR 网站强。免安装、用完关掉就行，遇到类似情况可以直接丢给它批量处理。📱 手机上：没有安卓版，官方目前只支持 Windows 和 Linux 桌面系统，只能放电脑上用。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows，免安装）",
          "steps": [
            { "text": "打开 Releases 页面下载最新版压缩包：", "code": "https://github.com/hiroi-sora/Umi-OCR/releases/latest", "after": "国内下载慢可以换用蓝奏云：https://hiroi-sora.lanzoul.com/s/umi-ocr" },
            { "text": "解压后直接运行：", "code": "Umi-OCR.exe" },
            { "text": "点「文档识别」，把扫描版 PDF 拖进去，选输出「可搜索的双层 PDF」，开始识别。" }
          ],
          "done": "识别完成后生成的 PDF 能用 Ctrl+F 搜索、能选中复制文字，就是识别对了。"
        }
      ],
      "url": "https://github.com/hiroi-sora/Umi-OCR"
    },
    {
      "emoji": "🛠",
      "repo": "AlexsJones/llmfit",
      "deploy": ["pc"],
      "title": "一条命令测出电脑能跑得动哪些本地大模型",
      "lang": "Rust",
      "stars": "40,747",
      "today": "547",
      "body": "llmfit 是个命令行小工具，跑一下就能检测电脑的 CPU、内存、显卡/显存，然后告诉你本地能流畅跑哪些开源大模型、跑多快，还会按质量、速度、显存适配度打分排序。支持 Windows、macOS、Linux，官方没提到要联网或者填 API key，纯本地检测。",
      "explain": "本地跑大模型需要模型本身塞进内存/显存里，模型越大越「聪明」但也越吃显卡和内存，普通电脑装太大的模型会卡到跑不动。这个工具相当于先帮你算一笔账：按这台电脑现在的配置，哪个档位的模型能跑得动、跑得流畅，省得下载几十 GB 下来发现根本带不动。",
      "opinion": "纠结要不要在本地跑大模型、或者要不要为了跑模型去租云 GPU 之前，先用这个测一下电脑的斤两，比瞎猜或者下载试错省时间。跑一次命令就有结果，不用联网也不留后患，想了解本地跑模型这条路值不值得折腾可以先看看。📱 手机上：不标配，官方列出的支持平台里没有安卓/Termux，能不能装没有依据，不保证。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "steps": [
            { "text": "用 WinGet 装：", "code": "winget install --exact --id AlexsJones.llmfit", "after": "也可以用 Scoop：scoop install llmfit，或者去 Releases 页面直接下载 exe" },
            { "text": "跑一下看推荐结果：", "code": "llmfit recommend" }
          ],
          "done": "命令行里打印出电脑的硬件信息和一份能跑的模型列表，就是装好了。"
        }
      ],
      "url": "https://github.com/AlexsJones/llmfit"
    },
    {
      "emoji": "📚",
      "repo": "521xueweihan/HelloGitHub",
      "deploy": ["read"],
      "title": "月刊：精选适合入门的有趣开源项目清单",
      "lang": "Python",
      "stars": "195,219",
      "today": "285",
      "body": "HelloGitHub 是一份开源月刊，每月 28 号更新一期，专门推荐 GitHub 上适合新手看的有趣项目、开源书籍、实战项目，内容是编辑精选出来的短介绍加链接，不是代码，直接当清单翻就行。",
      "explain": "这类仓库本身不是软件，是一份「别人帮你筛好的开源项目目录」，省掉自己在 GitHub 上一个个翻找的功夫，适合想拓宽眼界、找点新东西玩又不知道从哪下手的时候看。",
      "opinion": "自学路上想找点好玩又不难的开源项目练手或者单纯开眼界，翻这种精选清单比自己瞎逛 GitHub trending 效率高，挑几个看着顺眼的点进去看看就行，不用全看完。📱 手机上：能看——就是文字列表，手机浏览器打开仓库或者公众号就能读，不用装任何东西。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "直接打开仓库看历年期刊目录：", "code": "https://github.com/521xueweihan/HelloGitHub" },
            { "text": "或者打开官网阅读体验更好：", "code": "https://hellogithub.com" }
          ],
          "done": "能打开某一期看到项目列表，就是看成了。"
        }
      ],
      "url": "https://github.com/521xueweihan/HelloGitHub"
    }
  ]
};
