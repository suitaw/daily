DAILY_DATA["github/2026-12-11"] = {
  "date": "2026-12-11",
  "highlight": "今天最值得动手试的是 CowAgent——如果你想要一个能接到微信、飞书、Telegram 上的 AI 聊天机器人框架，它把多渠道接入、工具调用、长期记忆这些基础活都搭好了，一行命令就能跑起来。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "zhayujie/CowAgent",
      "deploy": ["pc", "cloud"],
      "title": "一行命令搭个能接微信飞书的AI聊天机器人",
      "lang": "Python",
      "stars": "48,303",
      "today": "14",
      "body": "CowAgent 是一个开源的个人 AI Agent 框架，一行命令就能跑起来，可以接入网页、微信、飞书、Slack、Telegram 等多个聊天渠道。它支持插入工具、技能和 MCP，还带长期记忆和多 Agent 协作。模型这边 Claude、GPT、DeepSeek、Qwen、GLM 等主流供应商都能配，网页控制台默认跑在本机 9899 端口。",
      "explain": "Agent 简单说就是会自己拆解任务、调用各种工具的 AI，不只是聊天接话。MCP 是让 AI 连接外部工具（比如查天气、发消息）的通用接口，相当于给 AI 装了一堆可插拔的插件口。「渠道」指的是微信、Telegram 这类你平时聊天用的 App，接好之后它们就能当 AI 的入口。",
      "opinion": "你本来就在做调 LLM API 搭小工具/Agent 的事，这个项目相当于把「多渠道接入+工具调用+记忆」这些基础活帮你搭好了，可以直接拿来改，也可以当参考实现看它怎么处理工具调用。如果就是想要一个能跑在微信或 Telegram 上的助手，直接用它比自己从零写快不少。📱 手机上：它用到的部分模型 SDK 在手机上大概率装不上（原生扩展编译不过），这个只适合装在电脑或云服务器上。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 / 云服务器",
          "intro": "Windows 用 PowerShell 一行命令装；云服务器用 bash 跑同一个脚本。",
          "steps": [
            { "text": "Windows 下打开 PowerShell（右键开始菜单选「Windows PowerShell」），运行安装脚本：", "code": "irm https://cdn.link-ai.tech/code/cow/run.ps1 | iex" },
            { "text": "Linux 云服务器下用 bash 运行安装脚本，下载慢或失败就先开代理：", "code": "bash <(curl -fsSL https://cdn.link-ai.tech/code/cow/run.sh)" },
            { "text": "装完用 cow 命令看状态：", "code": "cow status" },
            { "text": "在浏览器打开控制台，配置好 Claude/DeepSeek 等模型的 API Key 才能正常聊天。", "after": "地址是 http://localhost:9899。放云服务器上要把 config.json 里的 web_host 改成 0.0.0.0，设置 web_password，再在防火墙开放 9899 端口，不然谁都能连进你的控制台。" }
          ],
          "done": "浏览器打开 http://localhost:9899 能看到控制台，配好模型 Key 后发消息能收到回复，就算装成功。"
        }
      ],
      "url": "https://github.com/zhayujie/CowAgent"
    },
    {
      "emoji": "🤖",
      "repo": "hindsightai/hindsight",
      "deploy": ["pc", "cloud"],
      "title": "给AI Agent装一套会越用越懂你的记忆系统",
      "lang": "Python",
      "stars": "69,653",
      "today": "2,235",
      "body": "Hindsight 是一套给 AI Agent 用的记忆系统，分三个动作：retain（记下信息）、recall（取出记忆）、reflect（整理分析）。记忆按「bank」分开存放，互不干扰，系统还会把零散的事实慢慢归纳成有证据支撑的结论。官方说目标是「让 Agent 真正学习，而不只是存一堆聊天记录」。它提供 Python、Node.js、Go 的客户端，也能通过 REST API 或 MCP 接口调用。",
      "explain": "普通聊天机器人每次对话都是「失忆」的，关掉窗口就忘了你是谁；这类记忆系统就是给 AI 外接一个「笔记本+索引」，让它能记住之前聊过的事、学过的偏好。MCP 还是那个让 AI 连接外部工具的通用接口，这里是作为给 Agent 读写记忆的接口用。",
      "opinion": "如果你自己写的 Agent 小工具想要「记住用户说过的话」，不用自己造轮子，直接拿 Hindsight 当记忆后端接上就行，省去自己设计存储和检索逻辑的功夫。缺点是它背后要常驻跑一个服务，不是装完就能用的轻量脚本，适合你真的要给某个 Agent 项目加记忆功能时再动手，顺手翻翻没必要。📱 手机上：它要长期跑一个带数据库的服务，Termux 里折腾不现实，这个只适合装在电脑或云服务器上。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 / 云服务器（Python）",
          "intro": "官方更推荐用 Docker 跑，但要先装好 Docker；这里给的是不用 Docker、直接用 Python 装的路径，更省事，不保证所有环境都能一次装成功。",
          "steps": [
            { "text": "装好 Python 后，用 pip 装 Hindsight：", "code": "pip install hindsight-api" },
            { "text": "设置你的大模型 API Key（以 OpenAI 为例，换成你自己的 key）：", "code": "export HINDSIGHT_API_LLM_API_KEY=sk-xxx", "after": "Windows PowerShell 里要写成 $env:HINDSIGHT_API_LLM_API_KEY=\"sk-xxx\"，README 原文给的是 Linux/Mac 的 export 写法。" },
            { "text": "启动服务：", "code": "hindsight-api" },
            { "text": "浏览器打开管理界面，确认服务起来了。", "after": "地址是 http://localhost:9999（管理界面端口，接口本身在 8888 端口）。" }
          ],
          "done": "浏览器打开 http://localhost:9999 能看到 Hindsight 的界面，就是装成功了；外接数据库、Kubernetes 那些生产部署方式暂时用不上。"
        }
      ],
      "url": "https://github.com/hindsightai/hindsight"
    },
    {
      "emoji": "🎨",
      "repo": "koala73/worldmonitor",
      "deploy": ["phone", "pc", "cloud"],
      "title": "打开就能看的全球实时监控地球仪",
      "lang": "TypeScript",
      "stars": "92,272",
      "today": "239",
      "body": "worldmonitor 是一个实时全球情报仪表盘，用 3D 地球和平面地图展示新闻聚合、地缘局势和基础设施动态，还带 31 个国家的「不稳定指数」、金融行情追踪，以及能接 Ollama 跑本地 AI 分析。官方有托管的网页版，也能用 npx 直接跑终端版，不需要 API Key；自己要全套私有部署的话有一键安装脚本。它还提供 MCP 服务器接口，可以接进 AI Agent 里当数据源用。",
      "explain": "MCP 还是那个让 AI 连接外部工具的通用接口，这里相当于让你的 AI Agent 能直接「问」这个仪表盘拿最新的全球数据。「不稳定指数」是它自己算的一个综合打分，用来衡量一个国家局势紧不紧张，不是什么官方权威数据，看个大概就好。",
      "opinion": "单纯当个好玩的东西打开看看就不错，3D 地球转一转挺有意思；如果你对「给 Agent 接一个真实数据源」这种玩法感兴趣，它的 MCP 接口也是个现成的练手对象。不是刚需工具，有空的时候点开玩玩即可。📱 手机上：网页版直接用浏览器打开就行，命令行版用 Termux 自带的 Node 跑 npx 也大概率没问题，只是里面某些数据源在国内直连不通时会加载慢或拿不到数据，开代理再试。",
      "install": [
        {
          "title": "怎么用 · 📱 手机 / 💻 电脑",
          "intro": "最简单的是直接打开网页版，手机电脑都行；想要能装在手机 Termux 里的命令行版，用 npx 就能跑。",
          "steps": [
            { "text": "最简单：直接用浏览器打开官方网页版。", "after": "网址 https://www.worldmonitor.app，不用登录、不用装任何东西。" },
            { "text": "想要命令行终端版（Termux 里也能跑），用 npx 直接启动：", "code": "npx worldmonitor", "after": "第一次运行会自动下载，不用额外操作；长时间卡住没反应，大概率是部分数据源在国内直连不通，开代理再试。" },
            { "text": "想自己整套私有部署（带数据库）可以用官方一键安装脚本，适合放云服务器：", "code": "curl -fsSL https://www.worldmonitor.app/install.sh | bash", "after": "装完打开 http://localhost:3000 看，这条命令会拉取并启动好几个服务，不保证在所有云主机上都能一次成功。" }
          ],
          "done": "网页能打开看到地球仪和各种监控面板，或者命令行跑起来能看到终端里的仪表盘，就是用成功了。"
        }
      ],
      "url": "https://github.com/koala73/worldmonitor"
    },
    {
      "emoji": "🛠",
      "repo": "521xueweihan/GitHub520",
      "deploy": ["pc"],
      "title": "改个hosts文件让GitHub访问提速",
      "lang": "Python",
      "stars": "30,531",
      "today": "18",
      "body": "GitHub520 是一个只改 hosts 文件就能用的小工具，把 GitHub 相关域名直接指向可用的 IP，解决访问慢、图片加载不出来的问题，不需要装任何程序。它每天更新一份可用的 IP 列表，手动改一次 hosts，或者配合 SwitchHosts 之类的工具定时自动更新。",
      "explain": "hosts 文件是电脑里一张「域名对照表」，系统查网址时会先看这张表，查到就不用再去问域名服务器，所以改对了能让访问明显变快。这跟开代理是两件事：代理是把请求绕道转发，改 hosts 只是让系统更快找到 GitHub 的服务器地址。",
      "opinion": "你已经有能用的代理访问 GitHub，所以这个工具对你来说更像是「代理突然不好用时」的备用方案，或者给电脑上那些不方便开代理的场合（比如某个脚本、某个不支持代理的软件）提速用。花两分钟改一次 hosts 基本没坏处，值得备一份。📱 手机上：Android 改系统 hosts 文件需要 root 权限，不标；而且你平时 Termux 里访问 GitHub 已经是走代理，这个工具帮不上忙。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "核心就是把一段内容贴进 hosts 文件，管理员权限打开才能保存。",
          "steps": [
            { "text": "用记事本以「管理员身份运行」打开 hosts 文件：", "after": "文件路径是 C:\\Windows\\System32\\drivers\\etc\\hosts。" },
            { "text": "浏览器打开这个地址，把 # GitHub520 Host Start 到 # GitHub520 Host End 之间的内容整段复制：", "after": "地址 https://raw.hellogithub.com/hosts" },
            { "text": "粘贴到 hosts 文件末尾，保存。" },
            { "text": "刷新一下 DNS 缓存，打开 CMD 运行：", "code": "ipconfig /flushdns" },
            { "text": "嫌手动更新麻烦，可以装 SwitchHosts 这类工具，加一条远程 hosts 地址，设成每小时自动刷新：", "after": "远程地址还是 https://raw.hellogithub.com/hosts。" }
          ],
          "done": "改完之后访问 GitHub 网页、图片加载明显变快，就是生效了；没生效就重新刷新 DNS 或重启电脑再试。"
        }
      ],
      "url": "https://github.com/521xueweihan/GitHub520"
    },
    {
      "emoji": "📚",
      "repo": "521xueweihan/HelloGitHub",
      "deploy": ["read"],
      "title": "每月一期的新手开源项目清单",
      "lang": "Python",
      "stars": "194,308",
      "today": "223",
      "body": "HelloGitHub 是一份每月更新的开源项目清单，专挑有趣、对新手友好的项目来介绍，涵盖普通项目、开源书籍、实战项目和企业级项目几类。往期全部按期号存在仓库里，也能在官网或微信公众号上看。",
      "explain": "「新手友好」指的是项目本身代码量不大、文档写得清楚，看一眼就知道是干嘛的，不是那种得啃半天源码才搞懂的大型工程。",
      "opinion": "你平时自己摸索着学、自己找工具用，这份清单正好当成一个「逛开源世界」的入口，每个月花十分钟翻一翻，说不定能碰到哪个正好能接到你自己项目里用的小库。不是非看不可，但积累下来比自己瞎搜效率高。📱 手机上：纯网页浏览，手机电脑都能看，不涉及安装。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "intro": "每月一期，不用装任何东西，挑感兴趣的点开看就行。",
          "steps": [
            { "text": "官网直接看所有期刊：", "after": "地址 https://hellogithub.com" },
            { "text": "或者在仓库的 content 目录里翻历史期刊的原文。" }
          ],
          "done": "打开网页能看到按月份排好的项目列表，就是看对了。"
        }
      ],
      "url": "https://github.com/521xueweihan/HelloGitHub"
    }
  ]
};
