DAILY_DATA["github/2026-12-03"] = {
  "date": "2026-12-03",
  "highlight": "今天最值得先装的是 **ChromeDevTools/chrome-devtools-mcp**——装上之后 Claude Code 能自己打开一个真实的 Chrome 窗口帮你看控制台报错、网络请求，调试单文件网页项目能省一大截来回复制报错信息的功夫，官方仓库已经 60.2k 星。（今天 GitHub 热门榜页面抓取不稳定，下面几个是直接核实了每个项目仓库页确认过的，不代表精确的今日涨星排名。）",
  "items": [
    {
      "emoji": "🤖",
      "repo": "ChromeDevTools/chrome-devtools-mcp",
      "deploy": ["pc"],
      "title": "让Claude Code直接看懂网页调试信息",
      "stars": "60.2k",
      "body": "chrome-devtools-mcp 是 Chrome 团队官方出的一个 MCP 服务，装上后 Claude Code、Cursor 这类 AI 编程工具能直接控制和检查一个真实打开的 Chrome 浏览器：看控制台报错、看网络请求、截图、录性能分析，而不是只能听你口头描述哪里出错了。不需要额外的 API key，靠 npx 一条命令就能跑起来。",
      "explain": "**MCP** 是让 AI 编程工具连上外部能力的通用接口，这里连的能力是「操控一个真实浏览器」。平时你调试网页要自己打开控制台（DevTools）去看报错、看请求，这个工具相当于把这双眼睛也接给了 Claude Code，它能自己点开控制台看，不用你复制粘贴报错文字给它。",
      "opinion": "他的项目都是单文件 HTML+JS，调试时最常见的操作就是打开浏览器控制台看报错、看接口有没有调通；装上这个之后可以直接让 Claude Code 自己打开页面、自己看报错、自己改，对着改完再自己验证一遍，比人工来回贴报错信息快不少。免费、装卸都简单，值得试。📱 手机上：它要操控一个真正打开的桌面 Chrome 窗口，Termux 没有图形界面，跑不起来这类调试，这个工具建议只放电脑上用。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "需要先装好 Node.js（LTS 版即可）和桌面版 Chrome（新版本就行）。",
          "steps": [
            { "text": "在 Claude Code 对话框里输入（不是终端命令）：", "code": "/plugin marketplace add ChromeDevTools/chrome-devtools-mcp" },
            { "text": "接着输入：", "code": "/plugin install chrome-devtools-mcp@chrome-devtools-plugins", "after": "装完重启一下 Claude Code 让它生效。" },
            { "text": "跟 Claude Code 说一句，比如：", "code": "帮我打开这个页面，看看控制台有没有报错", "after": "这句是说给 Claude Code 的话，不是命令；第一次用它会自动弹出一个 Chrome 窗口。" }
          ],
          "done": "Claude Code 能自己弹出 Chrome 窗口、回报控制台报错或网络请求内容，就是装成功了。"
        }
      ],
      "url": "https://github.com/ChromeDevTools/chrome-devtools-mcp"
    },
    {
      "emoji": "🤖",
      "repo": "GoogleChrome/modern-web-guidance",
      "deploy": ["phone", "pc"],
      "title": "让Claude Code少写过时的网页代码",
      "stars": "28.7k",
      "body": "modern-web-guidance 也是 Chrome 团队出的一套「技能」，把网页标准的最新写法和各浏览器兼容性数据直接喂给 AI 编程工具，让它写代码前先查一下「这个写法现在还通不通用」，避免抄一些过时或已经不建议用的网页写法。全程本地查询，不用联网查 API、不用 key，装好就是一条 npx 命令。",
      "explain": "网页标准一直在更新，有些老教程里的写法现在已经过时甚至被浏览器弹警告，但 AI 训练数据里可能还留着旧写法。这套技能相当于给 Claude Code 配了一本「最新版网页写法手册」，写代码前先翻一下，而不是凭记忆照抄旧例子。",
      "opinion": "他写的都是不用框架的原生 HTML/JS，直接跟浏览器原始接口打交道，最容易踩「这个属性/API 现在不这么用了」的坑；装上这个让 Claude Code 写代码前先查一查，能少踩一些过时写法的坑。免费、本地跑、不满意随时卸，试错成本很低。📱 手机上：只是一个 npx 跑的 Node 命令行工具，不用装浏览器也不用编译，Termux 自带的 Node.js（要求 22 以上）够用，大概率没问题。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（命令一样）",
          "steps": [
            { "text": "一条命令装好（装的是 npm 上的包，不是从 GitHub 直接拉，不用加代理前缀）：", "code": "npx modern-web-guidance@latest install", "after": "会弹出一个交互式向导，跟着选默认选项就行。" },
            { "text": "（可选）不装先试一下效果：", "code": "npx modern-web-guidance@latest search \"animate a dialog modal backdrop\"" }
          ],
          "done": "向导走完没报错，或者试用命令能查出结果，就是装成功了。"
        }
      ],
      "url": "https://github.com/GoogleChrome/modern-web-guidance"
    },
    {
      "emoji": "🛠",
      "repo": "xifangczy/cat-catch",
      "deploy": ["phone", "pc"],
      "title": "浏览器扩展一键揪出网页里的资源链接",
      "stars": "23.4k",
      "body": "猫抓（cat-catch）是一个浏览器扩展，能把当前网页加载过的图片、音频、视频、字体等资源文件的直接链接都列出来，方便挑一个单独打开或下载，常被拿来找视频的真实播放地址。支持 Chrome、Edge、Firefox 桌面版，也有 Edge 安卓版。作者在说明里特别提醒：只能下载自己拥有或有权下载的内容，别拿去侵权下载。",
      "explain": "网页在加载时背后会偷偷发一堆请求去拿图片、视频这些文件，这个扩展就是把这些偷偷发生的请求全记下来、列成一个清单给你看，相当于给网页做一次「体检」，把藏在里面的文件地址都翻出来。",
      "opinion": "调试自己做的网页小工具时，想确认某张图/某段音频到底有没有加载成功，用它扫一下当前页面比翻开发者工具里的网络请求列表更直观；平时想单独存一个网页里的某个视频/图片文件也能用上。记得只处理自己有权下载的内容。📱 手机上：Edge 安卓版有对应的扩展，README 里放的是二维码没有直链，要在手机 Edge 的扩展商店里搜「cat-catch」装，搜不到就按仓库里的二维码扫；其他手机浏览器装不了。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（浏览器商店）",
          "steps": [
            { "text": "Chrome：打开 [Chrome 应用商店页面](https://chromewebstore.google.com/detail/cat-catch/jfedfbgedapdagkghmgibemcoggfppbb)，点「添加至 Chrome」" },
            { "text": "Edge：打开 [Edge 加载项页面](https://microsoftedge.microsoft.com/addons/detail/oohmdefbjalncfplafanlagojlakmjci)，点「获取」" },
            { "text": "Firefox：打开 [Firefox 附加组件页面](https://addons.mozilla.org/addon/cat-catch/)，点「添加到 Firefox」", "after": "README 提到这个页面需要非国区 IP 才能访问，打不开就先开代理，或改用 Chrome/Edge。" },
            { "text": "商店打不开的话，去 [Releases 页面](https://github.com/xifangczy/cat-catch/releases) 下载 .crx 文件，在浏览器扩展管理页打开「开发者模式」，把 .crx 文件直接拖进去安装", "after": "不保证每个浏览器版本都支持拖拽安装，失败就还是走商店或先开代理重试。" }
          ],
          "done": "浏览器右上角出现猫抓的图标，点开能列出当前页面的资源链接，就是装成功了。"
        },
        {
          "title": "安装步骤 · 📱 手机 Edge 安卓版",
          "steps": [
            { "text": "手机上打开 Edge 浏览器，进扩展商店搜索「cat-catch」或「猫抓」安装", "after": "不保证一定能搜到，搜不到就去仓库主页看作者放的二维码扫码安装。" }
          ],
          "done": "Edge 的扩展菜单里能看到猫抓，打开能列出资源链接，就是装成功了。"
        }
      ],
      "url": "https://github.com/xifangczy/cat-catch"
    },
    {
      "emoji": "📚",
      "repo": "521xueweihan/HelloGitHub",
      "deploy": ["read"],
      "title": "每月一期专挑新手能看懂的开源项目榜",
      "stars": "193k",
      "body": "HelloGitHub 是一份长期维护的月刊，专门分享 GitHub 上「有趣、入门级」的开源项目，内容还包括开源书籍、实战项目、企业级项目等分类，每月 28 号固定更新一期。比起直接刷 GitHub 热门榜（内容偏杂、门槛参差不齐），这份月刊是人工筛过的，更适合拿来找「这个方向有什么好上手的项目」。",
      "explain": "不用额外解释什么，就是一份定期更新的开源项目推荐清单。",
      "opinion": "自学阶段找项目练手，与其自己在热门榜里大海捞针，不如定期翻一下这份月刊，按分类挑几个和自己方向（比如 Python、AI 小工具）相关的入门项目看看别人怎么写。纯阅读性质，不用装东西，花十分钟翻一期就行。📱 手机上：就是打开网页或者看公众号文章，手机浏览器直接能看，没有任何限制。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开官网看最新一期：[hellogithub.com](https://hellogithub.com/)" },
            { "text": "或者在微信搜公众号「HelloGitHub」，关注后看月刊推送" }
          ],
          "done": "能打开官网或公众号文章，看到按分类列出的项目清单，就说明能看了。"
        }
      ],
      "url": "https://github.com/521xueweihan/HelloGitHub"
    },
    {
      "emoji": "💰",
      "repo": "we-promise/sure",
      "deploy": ["pc", "cloud"],
      "title": "自己部署的记账和净资产追踪App",
      "stars": "18.8k",
      "body": "Sure 是一个开源的个人记账/财务管理应用，支持用 Docker 自己部署，部署好后能用网页、macOS App、手机 App 等多种方式访问；自带「每日市场数据」功能，每天自动拉一次证券价格，方便给自己记的投资账户算市值，不涉及自动下单或交易。它是已经停止维护的 Maybe Finance 项目的社区继续开发版本。",
      "explain": "**自托管**是指把这个服务装在自己的电脑或服务器上跑，数据存在自己这边，不像大多数记账 App 那样数据存在别人公司的服务器上。**净资产**是个人理财里常用的指标，等于你名下所有资产加起来，再减掉欠的债务。",
      "opinion": "入门阶段想练手记账、算净资产变化，这个工具的分类记账和报表做得比较完整，自己部署一份练着用，顺便也能体会「自托管」是怎么回事。它有连真实银行账号自动同步流水的功能，建议先只用手动记账，不急着把真实网银密码交给它——先搞清楚它的安全机制再决定要不要连真实账户，光用来学记账、练手完全够了。📱 手机上：官方部署方式要用 Docker，Termux 装不了 Docker，这个只能放电脑或云服务器上跑，部署好之后手机浏览器打开网址访问没问题，但不能直接在手机上装服务本身。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows，Docker）",
          "intro": "先确认装好并打开了 Docker Desktop（没装的话去 docker.com 下载 Windows 版）。",
          "steps": [
            { "text": "新建一个空文件夹，在里面用 PowerShell 下载默认配置文件：", "code": "curl --fail --location --silent --show-error --output compose.yml https://raw.githubusercontent.com/we-promise/sure/main/compose.example.yml", "after": "下载慢或失败就先开代理再试。" },
            { "text": "生成一个密钥（用来加密数据），把输出的一长串字符复制下来：", "code": "openssl rand -hex 64", "after": "把这串字符填进 compose.yml 里 SECRET_KEY_BASE 对应的位置，官方说这项没有默认值，必须自己填。" },
            { "text": "启动服务：", "code": "docker compose up -d" },
            { "text": "浏览器打开 http://localhost:3000，按页面提示注册一个账号" }
          ],
          "done": "网页能打开注册页，注册完能登进去手动记一笔账，就是装成功了。"
        }
      ],
      "url": "https://github.com/we-promise/sure"
    }
  ]
};
