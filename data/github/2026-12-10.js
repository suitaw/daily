DAILY_DATA["github/2026-12-10"] = {
  "date": "2026-12-10",
  "highlight": "今天最值得现在就装的是 `context-mode`——免费、本地跑、不用额外 API key，能让 Claude Code / Codex 不被工具的长输出撑爆上下文，跑长任务卡顿基本能缓解。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "stablyai/orca",
      "deploy": ["pc"],
      "title": "用你自己的 Claude Code/Codex 账号同时跑一队干活的 AI 代理",
      "lang": "TypeScript",
      "stars": "169,390",
      "week": "17,969",
      "body": "Orca 是个桌面应用，能同时调度多个 AI 编程代理替你干活——从 Slack、Linear 或 GitHub 收到任务后，用你已经登录的 Claude Code 或 Codex 账号去跑，每个任务分到独立的工作区互不干扰，跑完能在软件里看 diff、写 commit、建 PR。也支持把执行放到远程服务器或云主机上跑。",
      "explain": "「工作区」就是给每个任务单独开一份代码副本，几个任务同时跑也不会互相改乱同一份文件；Slack、Linear 是国外团队常用的聊天和任务管理软件，这里的意思是你发条任务消息过去，AI 就会接手去做。",
      "opinion": "你平时同时用 Claude Code 和 Codex 写代码，Orca 相当于给这两个工具加了个调度台，能同时开几个任务跑，不用自己来回切终端、盯进度。适合手头几个项目同时推进、想并行跑任务的时候试试；日常改一两个文件没必要专门装它。📱 手机上：它是桌面软件，Termux 跑不了；有手机 App，但只是配对桌面端用的远程遥控，不能单独在手机上干活。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "steps": [
            { "text": "打开 [Orca 官网下载页](https://orca.dev/download)，下载 Windows 版安装包；网页打不开就先开代理" },
            { "text": "双击装完，打开 Orca，跟着软件内提示登录/连上你已有的 Claude Code 或 Codex（用现有订阅，不用额外填 API key），具体步骤官方页面没写细，照软件引导走就行" },
            { "text": "在 Orca 里新建一个任务，描述要做的事，它会分配给 Claude Code/Codex 去跑" }
          ],
          "done": "能在 Orca 里看到任务跑完生成的 diff 或 commit，就说明装成功了"
        }
      ],
      "url": "https://github.com/stablyai/orca"
    },
    {
      "emoji": "🛠",
      "repo": "mksglu/context-mode",
      "deploy": ["phone", "pc"],
      "title": "让 Claude Code/Codex 不被长输出撑爆上下文",
      "lang": "JavaScript",
      "stars": "35,390",
      "today": "114",
      "body": "Context Mode 是个本地小插件，跑在 Claude Code、Codex 等 11 种编程 Agent 里。工具调用出来的大段输出（比如一堆日志、搜索结果）不会直接灌进对话上下文，而是存进本机的一个小数据库，Agent 只在需要时查想要的那一段。官方自己测的 36 组场景里，中位数能把塞进上下文的字节数砍掉 99.4%。",
      "explain": "「上下文窗口」是 AI 一次能看懂的文字量上限，塞满了它就会变卡、变笨甚至「失忆」。这个插件相当于给 AI 配了个随身小本子——东西先记下来，要用再翻，不用全塞脑子里。",
      "opinion": "你平时让 Claude Code 跑长任务、读大文件或跑命令时，输出一长对话就容易变卡变笨，这个插件正好治这个毛病，而且免费、本地跑、不用额外 API key，装上基本没坏处，值得现在就试试。📱 手机上：它只要 Node.js（你装的版本够新），没有要编译的原生依赖，大概率能在 Termux 里装上，前提是你在手机上也跑 Claude Code 或 Codex。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux & 💻 电脑（命令一样）",
          "intro": "下面命令在 Termux 和 Windows（PowerShell 或 CMD）都能跑",
          "steps": [
            { "text": "先看 Node 版本够不够新（要 24.15 以上）：", "code": "node -v" },
            { "text": "全局装 context-mode：", "code": "npm i -g context-mode" },
            { "text": "跑初始化，把它接到你装的 Claude Code / Codex 上：", "code": "context-mode setup" },
            { "text": "重启 Claude Code 或 Codex，输入下面命令检查装没装好：", "code": "/ctx-doctor" }
          ],
          "done": "`/ctx-doctor` 显示正常，就说明以后工具的长输出会自动存到 `~/.context-mode`，不会再占满对话上下文"
        }
      ],
      "url": "https://github.com/mksglu/context-mode"
    },
    {
      "emoji": "🤖",
      "repo": "thesysdev/openui",
      "deploy": ["pc"],
      "title": "让 AI 直接「画」出能点的界面，不只是甩一堆文字",
      "lang": "TypeScript",
      "stars": "22,073",
      "week": "6,157",
      "body": "OpenUI 提供一套叫 OpenUI Lang 的格式，让大模型输出的不是纯文字，而是能直接渲染成按钮、卡片这种真实界面的结构化内容，还能边生成边显示。开发者先定义一套组件库，告诉模型只能用这些组件拼界面，模型吐出来的内容就能实时渲染成真界面。官方说比塞 JSON 省 token，但它自己给的测试数据是省了 52.8%，不是宣传语里的 67%，参考着看就行。",
      "explain": "你现在的小工具是把 AI 返回的文字直接显示出来；这个库则是让 AI 返回「界面该长什么样」，页面照着画出来，跟你手写 HTML/JS 拼页面是两种思路。",
      "opinion": "如果你想试试让 AI 自己决定界面长什么样（比如聊天机器人回复时直接给出可点的按钮而不是一段文字），这个能让你体验一下这个方向，它还提供免构建的浏览器打包版，理论上可以直接用 `<script>` 标签引进单文件页面。但要先定义组件库、学一点新概念，对习惯直接写 JS 拼页面的你来说有上手成本，建议先跑一遍官方示例看效果再决定要不要用到自己项目里。📱 手机上：官方给的命令是用 npx 建一个完整前端项目，会拉 React 之类的依赖，Termux 里能跑但比较吃力，不保证顺利，建议先在电脑上玩。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            { "text": "确认电脑装了 Node.js（官方没写清楚具体版本，装当前稳定版就行）" },
            { "text": "用官方脚手架生成一个示例项目：", "code": "npx @openuidev/cli@latest create --name genui-chat-app" },
            { "text": "按生成项目里自带的说明运行开发服务器，在浏览器里看效果" }
          ],
          "done": "能在浏览器里看到 AI 根据定义的组件库直接拼出一个可以点的界面，就算跑起来了"
        }
      ],
      "url": "https://github.com/thesysdev/openui"
    },
    {
      "emoji": "🛠",
      "repo": "vastsa/FileCodeBox",
      "deploy": ["phone", "cloud"],
      "title": "不用注册、靠取件码互传文件的小工具",
      "lang": "Python",
      "stars": "8,866",
      "today": "8",
      "body": "FileCodeBox 是个文件/文字分享工具：上传东西后拿一个取件码，对方输入取件码就能取，不用注册账号，官方也给了个在线演示站能直接用。",
      "explain": "就是「取快递」那种逻辑——东西放一个地方，给你一个码，凭码去取，比起群里传文件或用网盘分享链接更简单，用完也不留痕迹。",
      "opinion": "手机和电脑之间互传文件、或者给别人丢个文件又不想加好友建群，这个比网盘分享方便。官方在线版可以直接用不用自己搭；真要长期、私密地用，花十分钟用 Docker 自己搭一份也行。📱 手机上：在线版直接用手机浏览器打开就能用；自己用 Docker 搭服务端这部分，Termux 里没有 Docker，装不了，只能搭在有 Docker 的电脑或云服务器上。",
      "install": [
        {
          "title": "安装步骤 · 📱 直接用在线版 / ☁️ 自己搭一份（可选，需要有 Docker 的电脑或服务器）",
          "steps": [
            { "text": "不折腾就直接用：打开 [FileCodeBox 演示站](https://share.lanol.cn)，上传文件或文字，拿到取件码分享给对方，对方输入取件码就能取" },
            { "text": "想要一份自己长期用、不挂官方 demo 的，就在装了 Docker 的电脑或服务器上跑：", "code": "docker run -d --restart unless-stopped -p 12345:12345 -v ./data:/app/data -e APP_ENV=production -e LOG_LEVEL=warning --name filecodebox lanol/filecodebox:2.9.0", "after": "跑起来后打开 `http://那台机器的地址:12345`，跟着提示做一次初始化设置" }
          ],
          "done": "能上传一个文件拿到取件码，再用取件码把它取出来，就算用上了"
        }
      ],
      "url": "https://github.com/vastsa/FileCodeBox"
    },
    {
      "emoji": "💰",
      "repo": "XiaomingX/ai-money-maker-handbook",
      "deploy": ["read"],
      "title": "一份中文整理的「靠 AI 搞副业」思路清单",
      "stars": "9,691",
      "today": "232",
      "body": "这是一份纯文字的中文整理（也有英日韩版），收集了靠 AI 做副业的各种思路和案例，比如卖工具不追热点、拿时间换经验、自媒体引流，还有程序员常见的副业方向，比如做 AI 内容工具、帮人搭编码助手环境、接 API 聚合单之类。没有代码，纯读物。",
      "explain": "没有特别难的术语，就是一堆案例和思路的合集，可以当灵感清单翻一翻。",
      "opinion": "你自己也在接单做服务，这份清单里「卖工具」「接技术类单子」的思路和你现在做的事是一个路子，可以当成找新思路、对照自己做法的参考，别全信里面标「已验证」的说法，官方也没给证据支撑，不是教程，别指望照抄就能复制结果。📱 手机上：纯文字内容，手机浏览器直接打开 GitHub 页面看就行，不用装任何东西。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开 [仓库主页](https://github.com/XiaomingX/ai-money-maker-handbook) 看 README，默认就是中文版" }
          ],
          "done": "看完对「卖工具」「自媒体引流」这些思路有点感觉，就算看懂了"
        }
      ],
      "url": "https://github.com/XiaomingX/ai-money-maker-handbook"
    },
    {
      "emoji": "🎨",
      "repo": "maotoumao/MusicFree",
      "deploy": ["phone"],
      "title": "插件化、无广告的开源音乐播放器（安卓）",
      "lang": "TypeScript",
      "stars": "29,483",
      "today": "67",
      "body": "MusicFree 是个安卓音乐播放器，本身不内置任何音源，在线搜索和播放全靠自己装的插件，本地音频文件可以直接播放。完全免费、无广告，作者特别提醒各大应用商店里收费版/破解版都是冒牌的。",
      "explain": "「插件」就是给播放器加音源的小扩展包，装哪个插件就能从哪里搜歌，不装插件就只能播放手机里本来就有的音频文件。",
      "opinion": "单纯是个好用、干净的听歌工具，跟你做 AI 工具没关系，但免费无广告这点确实比应用商店里一堆塞满广告的播放器省心，想换个播放器可以试试。📱 手机上：官方发布的就是安卓安装包，直接在手机上装，不用电脑参与。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机安卓",
          "steps": [
            { "text": "打开 [Releases 页面](https://github.com/maotoumao/MusicFree/releases) 下载安卓安装包；GitHub 打不开就先开代理，或者换成 gitcode 镜像" },
            { "text": "安装安装包，安卓可能提示「未知来源」，允许安装就行" },
            { "text": "打开 App，在侧边栏「插件管理」里加插件，才能在线搜歌和播放" }
          ],
          "done": "能搜到歌并播放，就是装好了"
        }
      ],
      "url": "https://github.com/maotoumao/MusicFree"
    }
  ]
};
