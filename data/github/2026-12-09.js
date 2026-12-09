DAILY_DATA["github/2026-12-09"] = {
  "date": "2026-12-09",
  "highlight": "今天最值得先翻的是 `VoltAgent/awesome-design-md`——把一个知名网站的「设计规范文件」复制进项目，告诉 AI 代理照着做，页面风格立刻往那个品牌靠，纯文本文件，手机电脑都能用，不用装任何东西。",
  "items": [
    {
      "emoji": "🛠",
      "repo": "VoltAgent/awesome-design-md",
      "deploy": ["phone", "pc"],
      "title": "100 多个知名网站的设计规范文件，喂给 AI 就能照着风格出页面",
      "stars": "137,528",
      "week": "7,273",
      "body": "这个仓库收集了 100 多个知名品牌、产品官网的 `DESIGN.md` 文件，每份都是把配色、字体、间距、组件风格这些规则提炼成的纯文字说明。把某个网站对应的 `DESIGN.md` 复制到自己项目里，告诉 AI 代理照着做，生成页面的风格就会明显往那个品牌靠。每个站点还配了预览页，能直接在浏览器里看配色和组件长什么样。",
      "explain": "`DESIGN.md` 不是代码，是写给 AI 看的一份「风格说明书」——没有它，AI 生成页面时配色排版全靠自己猜，效果经常很随意；有了它，AI 能照着抄一套别人已经验证好看的风格。",
      "opinion": "你写的都是单文件 HTML，页面好不好看很吃设计经验，这种「风格说明书」正好能当免费的设计参考用：挑一个喜欢的风格文件丢进项目，告诉 AI 代理照着做就行，不用自己啃配色理论。缺点是目前只覆盖知名大厂风格，不一定贴合具体场景，生成结果还是要自己改。📱 手机上：能用，这就是纯文本文件，Termux 里 `git clone` 下来复制过去就行，不用装任何软件。",
      "install": [
        {
          "title": "怎么用 · 📱 手机 Termux",
          "steps": [
            { "text": "克隆仓库（这条命令前要加代理）：", "code": "https_proxy=http://127.0.0.1:7890 git clone https://github.com/VoltAgent/awesome-design-md.git" },
            { "text": "打开想要的风格对应的文件夹，把里面的 `DESIGN.md` 复制到自己项目的根目录。" },
            { "text": "在 Claude Code 里说一句「照着这份 DESIGN.md 的风格来」，让它边读文件边改页面。" }
          ],
          "done": "AI 改完之后页面配色、字体风格明显往那个品牌靠，就是用上了。"
        },
        {
          "title": "怎么用 · 💻 电脑",
          "steps": [
            { "text": "克隆仓库：", "code": "git clone https://github.com/VoltAgent/awesome-design-md.git", "after": "下载慢或失败就先开代理再重试。" },
            { "text": "把需要的风格文件夹里的 `DESIGN.md` 复制到自己项目根目录。" },
            { "text": "告诉自己的 AI 编码助手「照着这份 DESIGN.md 的风格来」。" }
          ],
          "done": "AI 改完之后页面配色、字体风格明显往那个品牌靠，就是用上了。"
        }
      ],
      "url": "https://github.com/VoltAgent/awesome-design-md"
    },
    {
      "emoji": "🤖",
      "repo": "jackwener/OpenCLI",
      "deploy": ["pc"],
      "title": "把网站变成命令行，还能让 AI 用你登录的 Chrome 自动操作网页",
      "lang": "JavaScript",
      "stars": "32,765",
      "today": "575",
      "body": "OpenCLI 内置 170 多个网站的适配器，一条命令就能从 Hacker News 这类网站拿到结构化数据。它还能接上电脑里已经登录的 Chrome，让 AI 代理自己点菜单、填表单、读页面内容，不用你导出 Cookie。配合 Claude Code 这类编码助手用，能省掉不少「打开网页手动抄数据」的活。",
      "explain": "`适配器`就是给每个网站写好的一套取数据规则，相当于帮你把网站结构翻译成 AI 能看懂的样子；`浏览器自动化`就是让程序代替你的手去点网页按钮、填表格。",
      "opinion": "如果你在用 AI 写能查资料、抓网页信息的小工具，这个能省掉不少自己写爬虫的活，尤其是那 170 多个现成的网站适配器。浏览器自动化这块功能要靠桌面 Chrome 装扩展，是给做 Agent 自动化开发的人用的，值不值得装先用免安装命令试一下再说。📱 手机上：Termux 能装 Node 版本的命令行部分，但浏览器自动化要靠桌面 Chrome 装扩展，手机上用不了，大概率只能用那几个不依赖浏览器的网站适配器命令，不建议专门为这个在手机上折腾。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            { "text": "确认 Node.js 版本不低于 20.18.1：", "code": "node --version" },
            { "text": "全局安装 OpenCLI：", "code": "npm install -g @jackwener/opencli", "after": "下载慢或失败就先开代理再重试。" },
            { "text": "检查安装是否正常：", "code": "opencli doctor" },
            { "text": "看看能用哪些网站适配器：", "code": "opencli list" },
            { "text": "试一下抓 Hacker News 热门：", "code": "opencli hackernews top --limit 5" },
            { "text": "要用自动操作已登录 Chrome 的功能，去 Chrome 应用商店搜索「OpenCLI」安装扩展；商店打不开就去仓库 Releases 页下载扩展包，解压后打开 `chrome://extensions`，开启「开发者模式」，用「加载已解压的扩展程序」手动装上。" }
          ],
          "done": "命令行能输出 Hacker News 的帖子列表，就算装成功了。"
        }
      ],
      "url": "https://github.com/jackwener/OpenCLI"
    },
    {
      "emoji": "🎨",
      "repo": "zhouxiaoka/autoclip",
      "deploy": ["pc", "cloud"],
      "title": "AI 自动把长视频剪成带字幕的短视频，OpusClip 的免费替代品",
      "lang": "Python",
      "stars": "23,364",
      "week": "3,360",
      "body": "丢一个视频链接或本地文件进去，AutoClip 会自动找出里面值得剪的片段，裁成竖屏短视频，顺手把字幕烧进画面、配好封面和标题，能直接发抖音、小红书、B 站这些平台。剪辑和渲染都在自己机器上跑，不用排队等别人的服务器处理，还提供 MCP 服务方便 AI 助手直接调用。",
      "explain": "`竖版重构`是把横屏视频里说话人的位置自动找出来，裁成适合手机竖着看的 9:16 画面；`MCP 服务`是说它能被 AI 助手直接调用，相当于给 AI 装了个剪视频的手。",
      "opinion": "如果平时要做讲解类短视频，这个能省掉手动找片段、加字幕、裁竖屏的大部分体力活，而且不收订阅费。可以不填任何 API key，改用本地模型全离线跑，只是本地跑的速度和效果可能打折扣。桌面版要 Apple Silicon 的 Mac 或者 Windows 10/11，自己的 Linux 服务器可以用 Docker 装成网页服务 24 小时跑。📱 手机上：官方只支持桌面系统和 Docker，没提供手机版本，大概率装不上，不建议在 Termux 里折腾。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（桌面版）",
          "steps": [
            { "text": "打开 [Releases 页面](https://github.com/zhouxiaoka/autoclip/releases) 下载对应系统的安装包。" },
            { "text": "装好打开应用，先试试内置的示例素材，不用填 API key。" }
          ],
          "done": "能在应用里看到剪好的短视频片段，就是装成功了。"
        },
        {
          "title": "安装步骤 · ☁️ 云服务器（Docker 自托管）",
          "intro": "适合想让它 24 小时挂在服务器上用的情况，需要先装好 Docker 和 Compose v2。",
          "steps": [
            { "text": "克隆仓库：", "code": "git clone https://github.com/zhouxiaoka/autoclip.git" },
            { "text": "进入目录，复制一份配置文件，建好需要的文件夹：", "code": "cd autoclip\ncp env.example .env\nmkdir -p data logs uploads" },
            { "text": "用 Docker Compose 启动：", "code": "docker compose up -d --build" },
            { "text": "打开网页：", "after": "地址是 http://localhost:3000，云服务器上要换成服务器的 IP 或域名。" }
          ],
          "done": "网页能打开并看到上传视频的界面，就是部署成功了。"
        }
      ],
      "url": "https://github.com/zhouxiaoka/autoclip"
    },
    {
      "emoji": "🛠",
      "repo": "RapidAI/RapidOCR",
      "deploy": ["pc"],
      "title": "离线跑的免费 OCR 识别工具，图片里的文字一键转文字",
      "lang": "Python",
      "stars": "8,755",
      "today": "22",
      "body": "RapidOCR 把开源的 PaddleOCR 模型转成了 ONNX 格式跑，识别速度快，不用联网、不用付费 API，默认支持中英文识别。装好之后几行 Python 代码就能把图片里的文字读出来，还能把识别结果画框标注导出看效果。",
      "explain": "OCR 就是「图片转文字」，把拍照或截图里的文字识别成可以复制粘贴的文本；ONNX 是一种通用的模型格式，好处是不用装一整套深度学习框架就能跑模型，跑起来更轻。",
      "opinion": "如果需要把扫描版 PDF 或者拍的照片转成文字再处理，这个比在线 OCR 网站更方便，不限次数也不用把图传到别人服务器上。几行代码就能用，装起来也不麻烦。📱 手机上：它依赖的 onnxruntime 官方预编译包是给标准 Linux 系统做的，和 Termux 用的系统库不是一回事，在 Termux 里装大概率会报错，建议直接在电脑上用。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑",
          "steps": [
            { "text": "装依赖：", "code": "pip install rapidocr onnxruntime" },
            { "text": "写几行代码试一下识别效果：", "code": "from rapidocr import RapidOCR\nengine = RapidOCR()\nresult = engine(\"你的图片路径或网址\")\nprint(result)" }
          ],
          "done": "`print` 能看到识别出的文字内容，就是装成功了。"
        }
      ],
      "url": "https://github.com/RapidAI/RapidOCR"
    },
    {
      "emoji": "📚",
      "repo": "jaywcjlove/reference",
      "deploy": ["read"],
      "title": "免费的程序员技术速查表合集，中文在线查命令和语法",
      "stars": "15,248",
      "today": "5",
      "body": "这个网站把 JavaScript、Python、Git、Docker、Vim、常用软件快捷键这些开发中会用到的东西整理成一张张速查表，想不起来某个命令怎么写、某个快捷键是什么的时候，搜一下比到处翻文档快。内容以英文版 Reference 项目为基础，翻译之外还加了不少中文内容。",
      "explain": "`速查表`就是把常用知识点浓缩成一页重点笔记，不是教程，是用来快速提醒「这个东西怎么写」的工具书。",
      "opinion": "学 Python 过程中经常会忘记某个语法或者某个库的用法，这种速查表翻起来比搜索引擎直接，适合当常备工具收藏。内容比较基础，不会讲为什么这么用，只是帮你想起来怎么写，深入理解还是得靠别的教程。📱 手机上：能用，就是个网页，手机浏览器直接打开就行。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开网页版：", "after": "地址是 https://jaywcjlove.github.io/reference，如果打不开，页面里还列了国内镜像站点。" }
          ],
          "done": "能看到分类列表和各种速查表内容，就是能正常使用了。"
        }
      ],
      "url": "https://github.com/jaywcjlove/reference"
    }
  ]
};
