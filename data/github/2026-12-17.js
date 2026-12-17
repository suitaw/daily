DAILY_DATA["github/2026-12-17"] = {
  "date": "2026-12-17",
  "highlight": "今天最值得花几分钟的是不用装任何东西的《Claude Code 实战技巧合集》——挑几条直接用到你每天在用的 Claude Code 上就见效；想更硬核一点，`kirara-ai` 能把豆包/DeepSeek 接到聊天软件里直接用。",
  "items": [
    {
      "emoji": "📚",
      "repo": "shanraisshan/claude-code-best-practice",
      "deploy": ["read"],
      "title": "一份整理好的 Claude Code 实战技巧合集，84 条",
      "lang": "HTML",
      "stars": "71,279",
      "today": "753",
      "body": "这是一份免费公开的 Claude Code 使用指南，把 Subagent、Skill、Hook、MCP 这些功能按场景整理成速查表，还收了 84 条实战技巧，按提示词、规划、上下文管理、调试等几类分好。里面还给了几份现成的 `.claude` 配置文件例子，可以直接拿来改。",
      "explain": "`MCP` 是让 AI 连上外部工具（比如数据库、浏览器）的通用接口，`Hook` 是在 AI 执行某个动作前后自动插一段你自己的检查逻辑；这份指南把这些功能配上例子讲明白是干嘛的、什么时候该用。",
      "opinion": "你天天用 Claude Code 写代码，这份东西等于是别人踩坑踩出来的作弊条，挑几条和自己工作流沾边的（比如上下文管理、调试那几类）试试就行，不用从头读到尾。📱 手机上：就是打开网页看，手机电脑都没问题。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开仓库页面，先看里面「84 条经验」那张分类表，挑感兴趣的几条点进去看" }
          ],
          "done": "挑到一两条能马上用在自己 Claude Code 工作流里的技巧，就算没白看。"
        }
      ],
      "url": "https://github.com/shanraisshan/claude-code-best-practice"
    },
    {
      "emoji": "🤖",
      "repo": "lss233/kirara-ai",
      "deploy": ["pc", "cloud"],
      "title": "一个现成的多平台 AI 聊天机器人框架，接得上豆包/DeepSeek",
      "lang": "Python",
      "stars": "19,462",
      "today": "51",
      "body": "这是一个可以自己 DIY 的多模态 AI 聊天机器人框架，能接到 QQ、Telegram、企业微信、微信公众号这些平台上；支持的模型列表里明确写了豆包，也支持 DeepSeek、OpenAI、Claude、Gemini 等一大串。装好之后有个网页管理后台，能在上面管模型、管插件、编排对话流程。",
      "explain": "简单说，这东西把「调用一个大模型 API」和「在微信/QQ 里跟人聊天」这两件事之间的脏活都做好了，你只要填 key、选模型，不用自己写消息收发、多轮上下文这些代码。",
      "opinion": "你平时就是拿 API 做工具和 Agent，这个框架能省掉「接到聊天软件里」这一步的重复劳动，拿来做个豆包/DeepSeek 小助手练手或者真用都行；配置有点门槛，要看文档去配模型和平台，值得花点时间跑通一次。📱 手机上：装不上，它依赖的 `pydantic-core` 是 Rust 写的，Termux 里编译不了（和 openai SDK 依赖的 jiter 一个坑），只能放电脑或云服务器跑。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 / ☁️ 云服务器（命令一样）",
          "intro": "确认电脑或服务器上装的是 Python 3.9 及以上版本。",
          "steps": [
            { "text": "装 kirara-ai 包：", "code": "pip install kirara-ai" },
            { "text": "启动 WebUI（这里让它监听所有网卡，端口 8888，云服务器记得在安全组/防火墙放行这个端口）：", "code": "python -m kirara_ai -H 0.0.0.0 -p 8888", "after": "只在本机用的话，把 0.0.0.0 换成 127.0.0.1 也行。" },
            { "text": "浏览器打开 http://127.0.0.1:8888（云服务器换成服务器 IP），第一次进去会让你设置管理员账号，按提示走完" },
            { "text": "登进去后找「连接 LLM」，把豆包或 DeepSeek 的 API key 填进去" }
          ],
          "done": "能用管理员账号登进 WebUI，在模型列表里看到你配置的豆包或 DeepSeek，就算装好了。"
        }
      ],
      "url": "https://github.com/lss233/kirara-ai"
    },
    {
      "emoji": "🛠",
      "repo": "jing332/tts-server-android",
      "deploy": ["phone"],
      "title": "安卓系统级文字转语音 App，能接自定义语音接口",
      "lang": "Kotlin",
      "stars": "4,573",
      "today": "2",
      "body": "这是一个安卓系统 TTS（文字转语音）App，内置了一个微软在线语音的演示接口可以直接用，也支持自己配置 HTTP 接口接别的语音服务；还能按中文双引号自动区分旁白和对话分开读，读失败能自动重试换备用配置。",
      "explain": "`TTS`（Text-to-Speech）就是把文字念出来。装成系统级 TTS 之后，手机上任何支持「朗读」功能的 App（看书软件、系统自带朗读）都能换成这个引擎发声，不用在每个 App 里单独配一遍。",
      "opinion": "如果你想让手机上的东西能「开口说话」（比如给自己的小工具加朗读功能，或者单纯想换个更自然的朗读声音），这个比系统自带的可选项多；想给自己的 Agent 配语音输出之前，可以先拿它练手摸清楚怎么接自定义语音接口。📱 手机上：这本来就是安卓 App，装 APK 就行；不保证所有机型都不用额外权限，大部分手机在系统设置的「文字转语音输出」里就能选它做默认引擎。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机安卓",
          "steps": [
            { "text": "打开仓库的 [Releases 页面](https://github.com/jing332/tts-server-android/releases)，下载最新的稳定版 APK" },
            { "text": "安装 APK（会提示「允许安装未知来源应用」，去系统设置里允许一下）" },
            { "text": "打开 App，装一个朗读引擎：偷懒直接用内置的微软在线演示接口，想长期稳定用就自己配一个 HTTP 语音接口" },
            { "text": "去手机系统设置里找「文字转语音输出」（不同机型路径不一样，常见在「设置→无障碍」或「设置→语言和输入法」），把默认引擎换成这个 App" }
          ],
          "done": "在那个设置页面点「收听示例」能听到它念出来的声音，就是装成功了。"
        }
      ],
      "url": "https://github.com/jing332/tts-server-android"
    },
    {
      "emoji": "🎨",
      "repo": "heygen-com/hyperframes",
      "deploy": ["pc"],
      "title": "把 HTML/CSS/JS 动画直接渲染成 MP4 视频的开源工具",
      "lang": "TypeScript",
      "stars": "108,550",
      "today": "2,118",
      "body": "HyperFrames 能把你写的 HTML、CSS、JS 动画逐帧渲染出来，编码成 MP4 视频，官方说法是「开源 AI 视频编辑器」。本地跑是靠 Node 命令行工具配无头 Chrome 渲染、FFmpeg 编码；也有免费的网页版 [HyperFrames Studio](https://hyperframes.studio) 能直接在浏览器里用，专业版 $25/月。",
      "explain": "`无头 Chrome`（headless Chrome）就是后台偷偷开一个不显示窗口的浏览器来截图渲染页面，很多网页转图片/视频的工具都这么干；`FFmpeg` 是最常用的音视频编码工具，几乎所有视频软件背后都靠它。",
      "opinion": "你平时就是写单文件 HTML，这工具等于让你用写网页的方式直接出视频，不用学专门的视频编辑软件，拿来做个演示动画或讲解视频可以试试。不想折腾命令行的话，直接用在线版 Studio 更快。📱 手机上：大概率装不上，无头 Chrome 在 Termux（aarch64，无 root）上基本跑不起来，老老实实放电脑。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "不想装东西的话，直接打开 [hyperframes.studio](https://hyperframes.studio) 在浏览器里用免费版就行；想批量生成或接进自己的流程再装下面这套命令行。",
          "steps": [
            { "text": "装好 Node.js 22.19 及以上版本和 FFmpeg（FFmpeg 官网下载 Windows 版，解压后把路径加进环境变量 PATH）", "after": "下载慢或失败就先开代理。" },
            { "text": "新建一个视频项目：", "code": "npx hyperframes init my-video" },
            { "text": "进项目目录，先预览效果：", "code": "cd my-video\nnpx hyperframes preview" },
            { "text": "确认没问题后渲染成 MP4：", "code": "npx hyperframes render" }
          ],
          "done": "项目目录下生成的 MP4 文件能正常播放，就是装成功了。"
        }
      ],
      "url": "https://github.com/heygen-com/hyperframes"
    },
    {
      "emoji": "📚",
      "repo": "jamwithai/production-agentic-rag-course",
      "deploy": ["pc"],
      "title": "手把手搭一个带检索的论文问答 Agent，7 周教程",
      "lang": "Python",
      "stars": "10,890",
      "today": "173",
      "body": "这是一门免费的实战课程，带你一步步搭一个能查 arXiv 论文、回答问题的 AI 助手：从最基础的关键词搜索开始，逐步加上向量检索、本地跑的大模型、监控、缓存，最后用 LangGraph 做成一个会自己判断要不要重新搜索的 Agent，还接了个 Telegram 机器人。一共 7 周内容，每周配一篇讲解文章和一份 Jupyter Notebook。",
      "explain": "`RAG`（检索增强生成）是让 AI 回答问题前先去资料库里查一遍相关内容再作答，不然大模型容易瞎编；`Agentic RAG` 是在这基础上让 AI 自己判断查到的资料够不够，要不要换个关键词重新查。`LangGraph` 是搭这种「AI 自己决定下一步走哪条路」流程的框架。",
      "opinion": "这个适合系统性搞懂「生产级 RAG/Agent 到底怎么搭」，比零散教程扎实，但门槛不低：要装 Docker Desktop，留够 8GB 内存和 20GB 硬盘，从第 4 周起还要去申请一个免费的 Jina API key。别指望半小时跑起来，挑个整块时间，在电脑上一周一周跟着过。📱 手机上：不行，课程要用 Docker 跑一堆服务（FastAPI、数据库等），Termux 没有 Docker。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "intro": "电脑要留够 8GB 内存、20GB 硬盘，并且装好 Docker Desktop、Python 3.12+、[uv](https://docs.astral.sh/uv/)。",
          "steps": [
            { "text": "克隆仓库到本地：", "code": "git clone https://github.com/jamwithai/production-agentic-rag-course.git\ncd production-agentic-rag-course", "after": "这一步要连 GitHub，下载慢或失败就先开代理。" },
            { "text": "复制一份配置文件，填好 key（从第 4 周开始要用到免费的 Jina API key）：", "code": "cp .env.example .env" },
            { "text": "装依赖：", "code": "uv sync" },
            { "text": "用 Docker 把 FastAPI、数据库这些服务一起拉起来：", "code": "docker compose up --build -d" },
            { "text": "检查服务是不是启动成功：", "code": "curl http://localhost:8000/api/v1/health" },
            { "text": "跟着某一周的内容学的时候，打开对应的 Notebook：", "code": "uv run jupyter notebook" }
          ],
          "done": "健康检查接口返回正常，并且 Notebook 能跑通第一周的代码，就算装好了。"
        }
      ],
      "url": "https://github.com/jamwithai/production-agentic-rag-course"
    }
  ]
};
