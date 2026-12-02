DAILY_DATA["github/2026-12-02"] = {
  "date": "2026-12-02",
  "highlight": "今天最值得动手试的是 **ponytail**——装进 Claude Code 后两条命令就好，它会让 AI 写代码前先想一遍有没有现成办法、别乱加依赖，跟不用框架的单文件网页风格很搭。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "DietrichGebert/ponytail",
      "deploy": ["phone", "pc"],
      "title": "让AI编程助手学会「偷懒」少写代码",
      "stars": "202,951",
      "today": "689",
      "body": "ponytail 是给 Claude Code、Codex 这类 AI 编程工具装的一个技能（Skill），核心规则是写代码前先按顺序检查一遍：这个需求是不是真的必要、代码库里有没有现成实现、标准库能不能做、平台自带能力能不能做、已经装的依赖能不能做，实在不行才自己写最小的实现。作者拿 Claude Opus 跑了 39 个任务测试，装了这个技能后代码行数少了一半多，花的时间和 token 也明显降了。举的例子是加一个日期选择器：不装时 AI 写了 335 行代码，装了之后改用浏览器自带的日期输入框，十来行就搞定。",
      "explain": "**技能（Skill）**可以理解成给 AI 编程助手的一份「行为说明书」，装上之后它干活时会照着说明书里的习惯来，不用你每次都重复提醒。它不是一个独立运行的软件，纯粹是一份文字规则，装在 Claude Code 或 Codex 里才生效。",
      "opinion": "他写的都是不用框架的单文件 HTML/JS 小工具，这个技能强调的「优先用浏览器自带能力、别乱加依赖」正好对路，装上去能让 Claude Code 少写没必要的代码、少引第三方库，代码也更干净。免费，装起来就是在 Claude Code 里打两条命令，没什么成本，值得试一试。📱 手机上：技能本身只是文字说明文件，不涉及编译，Termux 里的 Claude Code 应该能正常装和用。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux 和 💻 电脑（命令一样，在 Claude Code 里输入）",
          "intro": "下面是对话框里打的 Claude Code 指令，不是终端命令，不用加代理前缀。",
          "steps": [
            { "text": "添加技能市场：", "code": "/plugin marketplace add DietrichGebert/ponytail" },
            { "text": "安装插件：", "code": "/plugin install ponytail@ponytail" },
            { "text": "装完退出，重新开一个新会话让插件生效" }
          ],
          "done": "新会话里让 Claude Code 写个小功能，能感觉到它会先想有没有现成办法，不是一上来就堆一大堆代码，就是装成功了。"
        },
        {
          "title": "安装步骤 · 如果用 Codex",
          "steps": [
            { "text": "添加技能市场：", "code": "codex plugin marketplace add DietrichGebert/ponytail" },
            { "text": "安装插件：", "code": "codex plugin add ponytail@ponytail" },
            { "text": "打开 `/hooks`，把弹出的两个钩子设为信任，再开一个新会话" }
          ],
          "done": "同上，新会话里能看到它写代码变简洁了。"
        }
      ],
      "url": "https://github.com/DietrichGebert/ponytail"
    },
    {
      "emoji": "🛠",
      "repo": "XiaoYouChR/Ghost-Downloader-3",
      "deploy": ["phone", "pc"],
      "title": "一站式下载器，支持视频、BT、直播录制",
      "lang": "Python",
      "stars": "22,710",
      "today": "821",
      "body": "Ghost Downloader 3 是一个全能下载器，一个软件能装 HTTP 直链、BT/磁力、FTP、M3U8 直播流、eD2k 等多种协议的内容，还能下载 YouTube、B 站视频并选清晰度、字幕和分 P。下载 GitHub、HuggingFace 上的东西时走它自带的镜像加速，国内网络会快不少。它还兼容 aria2 的 RPC 接口，下载中途能改链接、请求头或代理，另外有配套浏览器扩展，能嗅探网页里的媒体资源直接丢给它下载。",
      "explain": "**BT/磁力**是一种不经过中心服务器、靠很多人互相传文件的下载方式，常用来传大文件。**M3U8** 是直播/点播常用的视频分段协议，简单说就是把一个视频拆成很多小段按顺序播放。**aria2** 是另一个老牌下载工具，很多软件（包括这个）都兼容它的控制接口，方便用脚本遥控下载任务。",
      "opinion": "日常用来下视频素材、下载 GitHub 上的大仓库或模型文件会比直接用浏览器稳，内置的 GitHub/HuggingFace 镜像加速对国内网络比较实用。它是桌面软件而不是命令行脚本，装好就是点点鼠标用，不用自己配环境。📱 手机上：官方真的发了 Android 版 apk（arm64-v8a），是独立的安卓 App，不用进 Termux 折腾，直接装包就行。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Android（装 apk，不用 Termux）",
          "steps": [
            { "text": "打开仓库的 [Releases 页面](https://github.com/XiaoYouChR/Ghost-Downloader-3/releases)，找最新版本" },
            { "text": "下载文件名里带 `Android-arm64-v8a` 的 apk，这个对应绝大多数手机" },
            { "text": "点开下载好的 apk 安装，首次装可能要去系统设置里允许「安装未知来源应用」，按提示打开权限就行" }
          ],
          "done": "能打开 App 看到下载器主界面，就是装好了。"
        },
        {
          "title": "安装步骤 · 💻 电脑 Windows",
          "steps": [
            { "text": "打开仓库的 [Releases 页面](https://github.com/XiaoYouChR/Ghost-Downloader-3/releases)" },
            { "text": "下载文件名里带 `Windows-x86_64-Setup.exe` 的安装包（普通电脑选这个）" },
            { "text": "双击运行，一路下一步装完", "after": "下载慢或失败就先开代理再试" }
          ],
          "done": "打开软件能看到任务列表界面，就是装好了。"
        }
      ],
      "url": "https://github.com/XiaoYouChR/Ghost-Downloader-3"
    },
    {
      "emoji": "🛠",
      "repo": "JoeanAmier/TikTokDownloader",
      "deploy": ["pc", "cloud"],
      "title": "批量下载抖音/TikTok作品，还能抓数据",
      "stars": "17,837",
      "today": "28",
      "body": "这是一个抖音/TikTok 的作品下载与数据采集工具，能下视频、图集、直播实况，也能批量抓一个账号发布、点赞、收藏的所有作品，连评论、搜索结果、热榜数据都能导出。直播的话能调 ffmpeg 直接把直播流录下来。它主要是命令行交互工具，另外还有一个 Web API 模式，启动后能在浏览器看接口文档，方便接到自己的脚本或网页里用。",
      "explain": "**Cookie** 是网站给浏览器发的一小段身份凭证，这里要手动把自己登录抖音/TikTok 后的 Cookie 复制进配置文件，软件才能用你的账号身份去抓那些需要登录才能看的内容。**Web API** 就是把软件的功能包成一个个网址接口，别的程序（比如自己写的小工具）发个请求过去就能用它的下载/采集功能，不用走命令行。",
      "opinion": "如果平时需要攒视频素材或者看某类内容的数据，这个工具比手动一个个保存省事很多；批量抓账号作品、热榜数据这些功能对做内容分析也有用。要注意公开作品不用登录就能下，想抓需要登录才能看的内容（比如私密收藏）才要去抓自己的 Cookie 填进配置文件。📱 手机上：它依赖一些需要编译的 Python 底层库，Termux 里大概率装不上，建议放电脑或者租的云服务器上跑。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 Windows",
          "steps": [
            { "text": "先装好 Python 3.12 及以上版本" },
            { "text": "下载项目源码，在仓库主页点 `Code → Download ZIP`，或者装了 git 的话直接拉取：", "code": "git clone https://github.com/JoeanAmier/TikTokDownloader.git", "after": "国内下载慢或失败就先开代理再试" },
            { "text": "进入项目目录，装依赖（用 uv，官方推荐）：", "code": "uv sync --no-dev" },
            { "text": "运行：", "code": "uv run main.py" }
          ],
          "done": "命令行里弹出程序菜单，就是装好了；想下需要登录才能看的内容，再按提示把 Cookie 填进配置文件。"
        },
        {
          "title": "安装步骤 · ☁️ 云服务器（Docker 自建网页版）",
          "intro": "不保证一定顺利，出问题多半是端口被占用或者镜像拉取超时，重试或换个端口即可",
          "steps": [
            { "text": "拉取官方镜像：", "code": "docker pull joeanamier/tiktok-downloader" },
            { "text": "启动容器，把 5555 端口映射出来：", "code": "docker run -d -p 5555:5555 joeanamier/tiktok-downloader" },
            { "text": "浏览器打开接口文档页面确认跑起来了，地址是云服务器 IP 加 `:5555/docs`" }
          ],
          "done": "能打开 `/docs` 页面看到接口列表，就是启动成功了。"
        }
      ],
      "url": "https://github.com/JoeanAmier/TikTokDownloader"
    },
    {
      "emoji": "🛠",
      "repo": "elementalsouls/Claude-BugHunter",
      "deploy": ["phone", "pc"],
      "title": "用 Claude Code 技能查自己网页的漏洞",
      "stars": "31,732",
      "today": "1,587",
      "body": "这是一个很大的 Claude Code 技能包，收录了 85 个技能和从过往披露的漏洞报告里整理出的攻击模式，主要是给专业漏洞赏金猎人和拿到授权的安全测试用的，涵盖 XSS、SQL 注入、SSRF 等常见网页漏洞，也包含不少针对企业系统的攻击链。作者在说明里特别提到，拿它来检查自己仓库的代码、做防御性审查也是合理用法。",
      "explain": "**XSS** 是网页里一种常见漏洞，简单说就是网页没处理好用户输入的内容，被人塞进一段恶意代码在别人浏览器里偷偷执行。**SQL 注入**类似，是输入的内容被当成数据库指令执行，可能导致数据被偷或被改。这个技能包里大部分内容是给专业「漏洞赏金猎人」（靠找企业系统漏洞赚赏金的人）用的，跟他的个人小工具关系不大。",
      "opinion": "这个包九成内容是冲着企业系统和职业赏金猎人设计的，攻击企业边界、写赏金报告这些对他完全用不上；但里面检测 XSS 一类网页常见漏洞的技能，拿来扫一下自己发布到 GitHub Pages 上、有用户输入或调 API 的页面，能帮着查漏补缺。建议只用网页漏洞检测相关的技能，其余企业攻击、赏金报告部分可以不管。另外官方说明里提到，即使是查自己的代码，Claude 自带的安全限制也可能挡掉一部分请求，这是正常现象，不代表装错了。📱 手机上：也是文字技能包，装法和上面 ponytail 一样，Termux 里的 Claude Code 应该能装。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux 和 💻 电脑（在 Claude Code 里输入）",
          "steps": [
            { "text": "添加技能市场：", "code": "/plugin marketplace add elementalsouls/Claude-BugHunter" },
            { "text": "安装插件：", "code": "/plugin install claude-bughunter@elementalsouls" },
            { "text": "装完直接用自然语言说要查哪个页面的安全问题，不用记命令" }
          ],
          "done": "AI 能列出具体风险点（比如页面哪里可能被插入脚本），就是装成功了。"
        }
      ],
      "url": "https://github.com/elementalsouls/Claude-BugHunter"
    },
    {
      "emoji": "📚",
      "repo": "ruanyf/weekly",
      "deploy": ["read"],
      "title": "每周一期的科技爱好者资讯周刊",
      "stars": "109,087",
      "today": "78",
      "body": "《科技爱好者周刊》是阮一峰维护的一份周刊，每周五固定发一期，收集这周值得关注的科技新闻、新工具、好文章和学习资源，分类整理好直接看。已经写了很多年，GitHub 上有十万多颗星，是圈内认可度很高的周刊之一。",
      "explain": "不涉及难懂的专业名词，就是一份按周更新的资讯合集，像看报纸摘要一样。",
      "opinion": "当成每周固定刷几分钟的信息源很合适，能顺便知道最近有什么新工具、新动向，不直接帮他写代码，但能拓宽眼界、说不定能碰到用得上的小工具。不用装任何软件，手机上打开网页就能看。📱 手机上：纯网页阅读，手机浏览器直接打开链接就行，完全没有限制。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开仓库的 [docs 目录](https://github.com/ruanyf/weekly/tree/master/docs)，找文件名数字最大的那一期" },
            { "text": "点开看，每期末尾会按类别列出当周的资讯、工具和文章" }
          ],
          "done": "打开能看到最近日期更新的内容，就是看对了。"
        }
      ],
      "url": "https://github.com/ruanyf/weekly"
    }
  ]
};
