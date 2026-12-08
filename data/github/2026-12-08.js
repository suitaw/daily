DAILY_DATA["github/2026-12-08"] = {
  "date": "2026-12-08",
  "highlight": "今天 GitHub 热门里扎堆冒出一批 AI 工具/Agent 相关项目，archify 最值得先动手——装一个技能包就能让 Claude Code 顺手给你的项目画结构图，一条命令、手机电脑都能跑，门槛最低。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "tt-a1i/archify",
      "deploy": ["phone", "pc"],
      "title": "用 AI 把代码仓库或想法变成一张能点的交互图",
      "lang": "JavaScript",
      "stars": "105,430",
      "today": "712",
      "body": "Archify 是装进 Claude Code、Codex 这类编程 Agent 里的一个技能包，你用一句话描述想要什么图，它就生成一个单独的 HTML 文件，打开就是一张可以点的架构图、流程图或时序图，一共给了 10 种图的模板。它还能直接读一个代码仓库，自动画出里面模块怎么连起来的架构图。生成的文件不用联网也能打开，方便存起来或发给别人看。",
      "explain": "`架构图`就是画清楚一个系统里各个部分（比如前端、数据库、缓存）怎么连接、数据怎么流动的图，平时写文档或跟别人讲清楚一个项目在干什么时常用。它是以`技能`的形式装进 Claude Code 的，也就是给 Claude Code 新加一项`本事`，不是单独一个要打开的软件。",
      "opinion": "你平时做的都是单文件 HTML 小工具，项目一多很容易自己都忘了哪个文件干什么，用它让 Claude Code 顺手画一张结构图存着，回头看代码或者给别人讲解时能省不少口舌。装的过程就一条命令，不占地方，成本很低，值得先装了试试。📱 手机上：能装——它就是一条 `npx` 命令，不需要编译任何东西，Termux 里直接能跑。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（命令一样）",
          "steps": [
            { "text": "给 Claude Code 和 Codex 装上这个技能，复制整行执行：", "code": "npx -y skills@latest add https://archify.si --skill archify --skill archify-pr --agent claude-code --agent codex --global --copy --yes", "after": "如果卡住半分钟没反应，可能是在拉取网络资源，Termux 里可以把命令开头换成 `https_proxy=http://127.0.0.1:7890 npx ...` 重试；电脑上就先开代理再重试。" },
            { "text": "装好后在 Claude Code 里直接用中文描述想要的图，比如「帮我画一张这个项目的调用关系图」，它会自动生成一个 HTML 文件。" }
          ],
          "done": "能看到 Claude Code 生成了一个 HTML 文件，双击打开是张图，就算装好了。"
        }
      ],
      "url": "https://github.com/tt-a1i/archify"
    },
    {
      "emoji": "🛠",
      "repo": "stablyai/orca",
      "deploy": ["pc"],
      "title": "一个桌面界面，同时开好几个 Claude Code/Codex 在跑",
      "lang": "TypeScript",
      "stars": "163,236",
      "week": "15,894",
      "body": "Orca 是一个桌面 App，把你已经在用的 Claude Code、Codex 这类命令行 Agent 包进一个图形界面里，一次能同时开几个，每个各自在独立的工作区（git worktree）里跑，互不干扰。界面上既有聊天式的对话框，也有能看到原始终端输出的视图，还能配合手机 App 收到「Agent 需要你确认」的提醒。它不是另一个 AI，是来管理你已有的那些 Agent 账号的工具。",
      "explain": "`git worktree`是 git 自带的功能，能让同一个代码仓库同时存在好几个独立的工作目录，这样几个 Agent 各改各的文件不会互相覆盖。Orca 相当于给这些独立工作目录配了一个统一的控制台。",
      "opinion": "你手上项目不少，如果经常是「这个任务丢给 Claude Code 跑着，自己先去弄别的」，这个工具能让你同时扔出去两三个任务并行跑，等手机提醒你再回来看结果，省得干等着一个任务跑完才能开始下一个。用的是你自己已经登录的 Claude Code / Codex，不用额外开账号。📱 手机上：装不上——这是一个桌面 App，官方只给 Windows/Mac/Linux 的安装包，没有能在 Termux 里跑的版本。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "steps": [
            { "text": "打开下载页 [orca.dev/download](https://orca.dev/download)，选 Windows 版下载安装。" },
            { "text": "装好打开后，按提示用你电脑上已经登录过的 Claude Code 或 Codex 账号接入，不用重新注册。", "after": "如果这台电脑没装过 Claude Code 或 Codex，先装好、登录一次再回来试这一步。" }
          ],
          "done": "能在 Orca 里看到一个可以对话的 Agent 窗口，说明装好了。"
        }
      ],
      "url": "https://github.com/stablyai/orca"
    },
    {
      "emoji": "🛠",
      "repo": "vastsa/FileCodeBox",
      "deploy": ["cloud"],
      "title": "不用注册，靠一个口令就能互传文件的小网盘",
      "lang": "Python",
      "stars": "8,852",
      "today": "5",
      "body": "FileCodeBox 是一个自己搭的小网盘，发送方上传文件或一段文字后会拿到一个口令（几位数字/字母），接收方在网页上输入口令就能取走，双方都不用注册账号。它还带了一个 MCP 接口，能让 AI 客户端直接帮你发文件或取文件。用 Docker 一条命令就能跑起来，数据存在自己这边。",
      "explain": "`Docker`是一种把一个程序连同它需要的运行环境打包成一个「盒子」的技术，好处是不用自己一项一项装环境，一条命令就能把整个服务跑起来。`MCP`是让 AI 连接外部工具的通用接口，相当于给 AI 装了个「万能插头」。",
      "opinion": "手机和电脑之间传文件、或者给别人丢个文件又不想走微信压缩画质，自己搭一个这种工具还挺实用，搭起来后是你自己的服务，不怕哪天别人的网盘链接失效。Docker 命令就一条，搭一次能长期用。📱 手机上：装不上——Termux 里没有 Docker，这条路走不通；可以搭在云服务器上，手机和电脑都能通过网页访问它。",
      "install": [
        {
          "title": "安装步骤 · ☁️ 云服务器（需要 Docker）",
          "intro": "没装 Docker 的话先在服务器上装好 Docker 再往下走。",
          "steps": [
            { "text": "拉取并运行镜像，整段复制到服务器终端执行：", "code": "docker run -d --restart unless-stopped \\\n  -p 12345:12345 \\\n  -v ./data:/app/data \\\n  -e APP_ENV=production \\\n  -e LOG_LEVEL=warning \\\n  --log-opt max-size=10m \\\n  --log-opt max-file=3 \\\n  --name filecodebox \\\n  lanol/filecodebox:2.9.0" },
            { "text": "打开 `http://服务器IP:12345`，按提示完成首次初始化（设置管理员密码）。" }
          ],
          "done": "能打开网页，看到上传框和取件口令输入框，就是装好了。"
        }
      ],
      "url": "https://github.com/vastsa/FileCodeBox"
    },
    {
      "emoji": "🤖",
      "repo": "google-labs-code/stitch-skills",
      "deploy": ["phone", "pc"],
      "title": "让 Claude Code 直接调 Google 的 AI 帮你出界面设计稿",
      "lang": "TypeScript",
      "stars": "17,186",
      "week": "2,534",
      "body": "这是一套给 Claude Code、Codex 这类编程 Agent 用的技能包，接的是 Google 的 Stitch 设计服务：用文字描述想要的界面风格，Agent 会调 Stitch 生成设计稿，也能把现成的前端代码转成设计稿，或者反过来按设计稿生成 React 代码。装的时候要先去 Stitch 官网注册拿一个免费的 API key。",
      "explain": "`Stitch`是 Google 做的一个用 AI 生成网页/App 界面设计稿的服务，形容一下想要的风格，它画出来给你参考或直接转成代码。`MCP`还是前面说的那个「万能插头」，这里插的是 Stitch 这个服务。",
      "opinion": "你做的都是单文件 HTML 小工具，界面好不好看全靠自己调，这个工具能先让 AI 出个设计方向参考，比自己瞪着空白页面想颜色排版省事。免费注册就能用，值得先去申请个 key 试一次。📱 手机上：大概率能装——装技能包和连 MCP 都是普通的 `npx`/`claude mcp` 命令，不需要编译任何东西，但生成设计稿这步要连 Google 的服务器，具体连不连得上不保证。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（命令一样）",
          "intro": "先去 [stitch.withgoogle.com](https://stitch.withgoogle.com) 用 Google 账号登录，在 Settings → API Keys 里生成一个免费的 Stitch API key，记下来。",
          "steps": [
            { "text": "把 Stitch 的 MCP 服务接到 Claude Code（把 YOUR_STITCH_API_KEY 换成你刚拿到的 key）：", "code": "claude mcp add --transport http stitch https://stitch.googleapis.com/mcp --header \"X-Goog-Api-Key: YOUR_STITCH_API_KEY\" --scope user" },
            { "text": "装技能包：", "code": "npx skills add google-labs-code/stitch-skills --skill '*'", "after": "Termux 里这步卡住或报错，把命令开头换成 `https_proxy=http://127.0.0.1:7890 npx ...` 重试；电脑上就先开代理再重试。" },
            { "text": "验证装上了没：", "code": "claude mcp list" }
          ],
          "done": "能看到 stitch 出现在列表里且状态正常，就是装好了。之后在 Claude Code 里描述想要的界面风格，它会调用 Stitch 生成设计稿。"
        }
      ],
      "url": "https://github.com/google-labs-code/stitch-skills"
    },
    {
      "emoji": "🤖",
      "repo": "langbot-app/LangBot",
      "deploy": ["pc", "cloud"],
      "title": "开源机器人平台，接你自己的大模型 key，挂到微信/QQ/Telegram 上聊天",
      "lang": "Python",
      "stars": "19,820",
      "today": "338",
      "body": "LangBot 是一个开源的 IM 机器人平台，带网页管理面板，能把 DeepSeek、豆包（火山引擎 Ark）这类大模型接到微信客服号、QQ、Telegram、Discord 等平台上，支持插件和简单的知识库问答，机器人上线后能 24 小时自动回复。用 Docker Compose 一条命令就能把整套服务跑起来，管理面板地址是 `http://本机或服务器IP:5300`。",
      "explain": "`知识库问答`就是先把你自己的文档喂给它，之后别人问相关问题，它会先去你的文档里找答案再回答，而不是瞎编。`插件`是可以额外装的功能模块，比如接网盘搜索、天气查询之类。",
      "opinion": "如果你想做一个挂在微信或 Telegram 上、用你自己 DeepSeek key 回答问题的客服/陪聊机器人，这个比自己从头拼 webhook+模型调用省不少事，管理面板也能直接看对话记录调 prompt。豆包要走火山引擎 Ark 的接口，注册流程比 DeepSeek 麻烦一些，建议先用 DeepSeek 试通。📱 手机上：装不上——它直接依赖 openai、anthropic 这两个 Python SDK，这类库要编译原生扩展，Termux 手机环境编译不过去；可以装在电脑或云服务器上，24 小时跑着让手机随时能聊。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 / ☁️ 云服务器（用 Docker，命令一样）",
          "intro": "需要先装好 Docker。",
          "steps": [
            { "text": "拉取代码：", "code": "git clone https://github.com/langbot-app/LangBot\ncd LangBot/docker", "after": "下载慢或失败就先开代理再重试，国内的云服务器一般不用开。" },
            { "text": "用 Docker Compose 启动：", "code": "docker compose --profile all up -d" },
            { "text": "打开 `http://localhost:5300`（云服务器上换成服务器 IP），首次访问会提示设置管理员账号密码。" },
            { "text": "在管理面板里添加一个模型供应商，填 DeepSeek 或火山引擎 Ark 的 API key，再创建一个机器人连到你要用的聊天平台，跟着面板提示走就行。" }
          ],
          "done": "管理面板能登录、模型测试连接成功，就算装好了；具体连哪个聊天平台看面板里的教程。"
        }
      ],
      "url": "https://github.com/langbot-app/LangBot"
    },
    {
      "emoji": "🛠",
      "repo": "ScottSloan/Bili23-Downloader",
      "deploy": ["pc"],
      "title": "跨平台的 B 站视频下载器，能顺带存弹幕和字幕",
      "lang": "Python",
      "stars": "9,692",
      "today": "53",
      "body": "Bili23-Downloader 是一个开源的哔哩哔哩视频下载工具，支持多线程下载、音视频分离、顺带保存弹幕和字幕文件，还能按 Kodi/Jellyfin 这类媒体库软件认得的格式整理文件名和元数据。官方直接给 Windows、Linux、macOS 打包好的安装包，不用自己配环境。",
      "explain": "`弹幕`就是视频播放时飘在画面上的那些实时评论，`NFO 元数据`是给媒体库软件看的一份信息说明文件，方便它自动认出视频的标题、简介这些信息。",
      "opinion": "需要把视频存下来反复看、做笔记或者转文字翻译的时候，这个比浏览器插件稳定，还能把字幕和弹幕一起存下来。装的是现成安装包，装完双击就能用，不用折腾命令行。📱 手机上：装不上——官方只打了 Windows/Linux/macOS 的包，没有安卓版本。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            { "text": "去 [Releases 页面](https://github.com/ScottSloan/Bili23-Downloader/releases/latest)下载对应系统的安装包，国内访问慢就用[官方镜像站](https://bili23.scott-sloan.cn/doc/releases.html)。" },
            { "text": "装好打开，粘贴 B 站视频链接，选清晰度和要不要分离音视频，点下载就行。" }
          ],
          "done": "能打开软件界面，粘贴链接后看到视频标题和封面弹出来，就是装好了。"
        }
      ],
      "url": "https://github.com/ScottSloan/Bili23-Downloader"
    }
  ]
};
