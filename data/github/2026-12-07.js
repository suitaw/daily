DAILY_DATA["github/2026-12-07"] = {
  "date": "2026-12-07",
  "highlight": "今天最值得动手的是 `superpowers`：一条命令就能给 Claude Code 装上一整套「头脑风暴→写计划→测试驱动开发→代码审查」的开发流程，上线以来涨星极快，装一下跟没装对比感受很明显。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "obra/superpowers",
      "deploy": ["phone", "pc"],
      "title": "给 Claude Code 装一套完整开发方法论",
      "lang": "Shell",
      "stars": "333,908",
      "week": "5,642",
      "body": "这是一个装在 Claude Code（以及 Codex、Cursor、Gemini CLI 等多种 AI 编程助手）里的插件，把「先头脑风暴想清楚要做什么→开分支→写计划→照计划一步步写代码→先写测试再写实现→代码审查→收尾合并」这一整套开发流程打包成了技能包。装上以后，AI 处理任务会自动照这套流程走，而不是上来就一股脑写代码。",
      "explain": "「插件/技能」是给 AI 编程助手装的功能包，装上以后它处理任务时会多一套固定的做事方式，不用你每次都重新教它。「测试驱动开发（TDD）」是先写好「这段代码应该做到什么」的测试，再去写实现代码，这样改动了哪里把之前的功能弄坏了，跑一下测试就知道。",
      "opinion": "他平时用 Claude Code 自己写小工具，一个人包办从想法到上线的全过程，很容易图快跳过写计划、测试这些步骤。装上这个插件后，AI 会按一套更规范的流程走，对减少「改了这里、坏了那里」这种问题应该有帮助，值得花几分钟装上试一次完整任务。📱 手机上：插件本身是文字技能包，没有要编译的东西，Termux 里的 Claude Code 应该能正常装上用；如果装的时候连不上 GitHub，大概率是网络问题，确认能访问 GitHub 后再试。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux 和 💻 电脑（在 Claude Code 里输入）",
          "steps": [
            {
              "text": "方法一：直接在 Claude Code 对话框里输入这条命令安装：",
              "code": "/plugin install superpowers@claude-plugins-official"
            },
            {
              "text": "如果提示找不到这个插件市场，就用方法二：先加一个市场，再装插件（两条命令依次输入）：",
              "code": "/plugin marketplace add obra/superpowers-marketplace\n/plugin install superpowers@superpowers-marketplace"
            },
            {
              "text": "装完直接正常跟 Claude Code 交代一个任务，不用记额外命令"
            }
          ],
          "done": "交代任务后，AI 先列计划、分步骤做、还主动跑了测试再给你结果，就是装成功了。"
        }
      ],
      "url": "https://github.com/obra/superpowers"
    },
    {
      "emoji": "🤖",
      "repo": "ChromeDevTools/chrome-devtools-mcp",
      "deploy": ["pc"],
      "title": "让 AI 编程助手直接打开 Chrome 调试网页",
      "lang": "TypeScript",
      "stars": "61,339",
      "today": "405",
      "body": "Google Chrome DevTools 团队官方出的一个 MCP 服务，装上后 Claude Code 这类 AI 编程助手可以直接控制 Chrome：打开指定网页、点击、看控制台报错、看网络请求、截图，相当于把浏览器自带的开发者工具接给 AI 用，AI 自己就能验证网页改动有没有效果。",
      "explain": "MCP（Model Context Protocol）是现在不少 AI 编程助手通用的「接外部工具」的接口，装了对应的 MCP 服务，AI 就能直接用这个工具操作，不用你中间转述。这里接的是 Chrome 的远程调试接口，AI 相当于拿到了一个「看得见网页、能点按钮」的浏览器。",
      "opinion": "他做的工具都是单文件 HTML 网页，平时改完要自己开浏览器点一遍、看控制台有没有报错才能确认效果。装上这个之后可以直接让 AI 打开网页自己检查、自己截图核对，省掉来回手动操作验证的步骤，对调试网页报错、确认页面效果很直接有用。📱 手机上：需要本机装好 Chrome 浏览器给它控制，Termux 里没有这个条件，这个工具装不了，只能在电脑上用。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            {
              "text": "确认电脑上有 Chrome 浏览器（当前稳定版或更新），然后在 Claude Code 里加这个插件市场：",
              "code": "/plugin marketplace add ChromeDevTools/chrome-devtools-mcp"
            },
            {
              "text": "装插件：",
              "code": "/plugin install chrome-devtools-mcp@chrome-devtools-plugins"
            },
            {
              "text": "如果用的不是 Claude Code 插件市场，也可以在对应客户端的 MCP 配置文件里手动加：",
              "code": "{\n  \"mcpServers\": {\n    \"chrome-devtools\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"chrome-devtools-mcp@latest\"]\n    }\n  }\n}",
              "after": "不同客户端的配置文件路径不一样，具体看它自己的文档。"
            }
          ],
          "done": "跟 AI 说「用 chrome-devtools 打开某个网页，看看控制台有没有报错」，它能直接给出结果，就是装成功了。"
        }
      ],
      "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp"
    },
    {
      "emoji": "🛠",
      "repo": "kunkundi/crossdesk",
      "deploy": ["phone", "pc"],
      "title": "免费的跨平台远程桌面，手机能控制电脑",
      "lang": "C++",
      "stars": "12,062",
      "week": "2,822",
      "body": "一个轻量的跨平台远程桌面软件，Windows/Mac/Linux 电脑可以当被控端也可以当控制端，Android 手机和网页只能当控制端（去控制别的设备）。不用注册账号，靠一个 9 位设备 ID 加连接密码配对；默认走直连，官方建议自己搭一个信令/中转服务器连接会更稳。",
      "explain": "「被控端」是被远程操作的那台设备（比如你的电脑），「控制端」是拿来操作别人的那台（比如你的手机）。远程连接默认走点对点直连，双方网络环境不一定对得上，所以官方建议自己搭一个「信令服务器」帮两边先牵上线——有点像两边先打个电话约好怎么见面，而不是直接硬碰硬找对方。",
      "opinion": "他有电脑也有手机，这类工具可以用来在手机上临时看一眼、操作一下电脑（比如看脚本跑完没有）。免费、不用账号登录是优点，但默认直连不一定稳，想稳定用还得自己折腾一个信令/中转服务器，这步比较麻烦，不保证顺利，图省事可以先试试默认模式能不能连上。📱 手机上：Android 版有官方签名好的现成 APK，在 Releases 页面能直接下载安装，不用编译。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机（Android，控制端）",
          "steps": [
            {
              "text": "打开 Releases 页面，下载最新版里 arm64 的 Android APK（官方签名，可以直接装）：https://github.com/kunkundi/crossdesk/releases"
            },
            {
              "text": "手机上允许安装未知来源应用后，安装这个 APK"
            }
          ],
          "done": "打开 App 能看到自己设备的 9 位 ID，就是装好了；要连哪台电脑，还得先把那台电脑的软件跑起来。"
        },
        {
          "title": "安装步骤 · 💻 电脑（Windows，被控端/控制端）",
          "steps": [
            {
              "text": "打开同一个 Releases 页面，下载 Windows 版（有装好版和免安装的便携版）安装或解压运行",
              "after": "下载慢或失败就先开代理。"
            },
            {
              "text": "打开软件，在设置里能看到自己的设备 ID 和连接密码（密码可以自己改）"
            },
            {
              "text": "默认直连模式理论上能直接用；想更稳的话官方建议自己搭信令/TURN 服务器，这步比较折腾，不保证顺利，教程在仓库的部署文档里，图省事可以先跳过"
            }
          ],
          "done": "手机 App 输入电脑这边的设备 ID 和密码，能看到电脑屏幕，就算连通了。"
        }
      ],
      "url": "https://github.com/kunkundi/crossdesk"
    },
    {
      "emoji": "🤖",
      "repo": "mvanhorn/last30days-skill",
      "deploy": ["phone", "pc"],
      "title": "一句话让 AI 扫 15+ 网站帮你做调研",
      "lang": "Python",
      "stars": "81,449",
      "week": "4,233",
      "body": "一个 Claude Code（也支持 Codex、Cursor、Gemini CLI 等）的技能包，装上后输入 `/last30days 关键词`，它会并行去 Reddit、Hacker News、GitHub、Polymarket 等十几个网站搜一遍，整理成一份带来源链接的研究简报。Reddit、Hacker News、Polymarket、GitHub 这几个来源不用填任何 key 就能用；想查 X、YouTube、TikTok 等平台，得自己申请对应的 key 或装额外工具。",
      "explain": "Polymarket 是一个「预测市场」网站，大家对某件事（比如一场选举的结果）下注猜概率，这里只是把它当成一个「大家怎么看」的参考来源去读数据，不是让你去上面下注。",
      "opinion": "他平时做的是自己的小工具和副业项目，出新想法前查一查有没有人已经在做、风评怎么样，这个工具能省掉自己一个个开网页搜的时间。免费的几个来源够日常用，接 X/YouTube 这类平台的 key 是可选项，不配也不影响基本功能，值得先装上用免费来源试试。📱 手机上：核心是 Python 脚本加几个免费小工具，不依赖 jiter、openai 这类编译不过的库，Termux 应该能正常用；只是想查 YouTube/TikTok 得额外装 yt-dlp 和 Node，门槛会高一点，先只用免费来源问题不大。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux 和 💻 电脑（命令一样，在 Claude Code 里输入）",
          "steps": [
            {
              "text": "加市场并装插件：",
              "code": "/plugin marketplace add mvanhorn/last30days-skill\n/plugin install last30days"
            },
            {
              "text": "装好后试着跑一次：",
              "code": "/last30days 你想研究的关键词"
            }
          ],
          "after": "第一次用会弹一个安装向导，帮你装 arXiv/Techmeme/Yahoo Finance 用到的免费小工具，不想装全可以跳过，只用不需要 key 的 Reddit/HN/Polymarket/GitHub 这几个来源。",
          "done": "命令跑完给你一份带各来源链接的整理简报，就是装成功了。"
        }
      ],
      "url": "https://github.com/mvanhorn/last30days-skill"
    },
    {
      "emoji": "📚",
      "repo": "1c7/chinese-independent-developer",
      "deploy": ["read"],
      "title": "中文独立开发者在做的项目大合集",
      "stars": "62,566",
      "today": "18",
      "body": "一份持续更新的清单，收集中文独立开发者正在做或已经上线的项目，涵盖工具、App、网站各种方向，每条带简介和链接，不是软件，是一份精选链接清单。",
      "explain": "「独立开发者」指不靠团队，自己一个人把想法做到上线的开发者——这个不用多解释，读者本身就是。",
      "opinion": "他也是一个人把想法做到上线的独立开发者，翻一翻这份清单能看看同类开发者最近在做什么方向、怎么做的，找灵感或者避免重复造轮子都用得上；内容比较多，建议用搜索关键词定位，不用从头翻。📱 手机上：就是一份网页清单，手机浏览器直接打开 GitHub 页面看就行，不用装任何东西。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            {
              "text": "直接用手机或电脑浏览器打开仓库主页：https://github.com/1c7/chinese-independent-developer"
            },
            {
              "text": "用浏览器的搜索功能（Ctrl+F 或手机的页内搜索）找感兴趣的关键词"
            }
          ],
          "done": "能看到按方向分类列出的项目清单和链接，就说明能看了。"
        }
      ],
      "url": "https://github.com/1c7/chinese-independent-developer"
    }
  ]
};
