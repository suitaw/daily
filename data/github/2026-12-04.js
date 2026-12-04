DAILY_DATA["github/2026-12-04"] = {
  "date": "2026-12-04",
  "highlight": "今天最值得现在就动手试的是 `CloudflareSpeedTest`——下载解压跑一条命令，几分钟就能看出当前网络到 Cloudflare 最快的节点在哪，比其他几个要搭环境的项目省事得多。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "ag-ui-protocol/ag-ui",
      "deploy": ["pc"],
      "title": "给AI智能体和网页前端定义统一的通信协议",
      "lang": "TypeScript",
      "stars": "22,574",
      "week": "753",
      "body": "AG-UI（Agent-User Interaction Protocol）是一套开放协议，用一条双向的事件流连接AI智能体和给人用的前端界面，不管后端用的是哪个Agent框架都能接。协议已经到1.0版本，官方给了TypeScript、Python、.NET三种SDK，还配了一个在线Demo站。不用这类协议时，每换一个Agent框架就要给前端重新写一套对接逻辑，用它能省掉这部分重复活。",
      "explain": "LLM对话和普通网页请求不一样：它要一边生成一边往外吐字（流式输出）、过程中可能去调用工具、还可能要停下来等人确认，这些行为不是传统网页「发请求→等结果」的模式能直接套的。AG-UI要做的，是给这些「智能体行为」定一套统一的消息格式，前端只要认这套格式，换哪个Agent框架都不用重写对接代码。",
      "opinion": "他平时做的是单文件HTML+原生JS的AI小工具，目前都是自己手写对接LLM API和流式输出的逻辑；看一眼AG-UI的事件设计（消息、工具调用、状态更新分别怎么定义），能借鉴一些思路用在自己项目里，不一定要真的接入这套协议。官方脚手架生成的Demo要调用OpenAI接口，属于「看懂设计思路」用途，别当成一个要长期跑起来的工具。📱 手机上：大概率装不上——官方协议库是基于Pydantic构建的，它的核心`pydantic-core`是用Rust写的，Termux里没装Rust编译环境，大概率会在装依赖那一步直接报错，建议在电脑上试。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（用官方脚手架看Demo长什么样）",
          "intro": "这里用官方脚手架一键生成一个带Demo的完整项目，主要是为了看懂AG-UI的事件流长什么样，不是非装不可的工具。",
          "steps": [
            { "text": "新建一个空文件夹，生成官方的前端+智能体模板项目：", "code": "npx create-ag-ui-app@latest" },
            { "text": "进入生成的项目目录，配置OpenAI密钥（模板默认调用的是OpenAI接口，不支持直接填豆包/DeepSeek的key）：", "code": "export OPENAI_API_KEY=\"sk-...\"", "after": "Windows PowerShell下改成：`$env:OPENAI_API_KEY=\"sk-...\"`" },
            { "text": "启动开发服务器：", "code": "npm run dev" }
          ],
          "done": "终端提示本地访问地址后，浏览器打开能看到一个可以对话、带工具调用过程展示的Agent聊天界面，就算跑起来了"
        }
      ],
      "url": "https://github.com/ag-ui-protocol/ag-ui"
    },
    {
      "emoji": "🛠",
      "repo": "XIU2/CloudflareSpeedTest",
      "deploy": ["phone", "pc"],
      "title": "自动挑出当前网络下最快的Cloudflare节点IP",
      "lang": "Go",
      "stars": "30,449",
      "today": "22",
      "body": "这是个命令行小工具，原理是对一批Cloudflare的IP挨个测延迟和下载速度，按速度排序，挑出最快的几个写进`result.csv`。不少挂了Cloudflare CDN的网站在国内直连某些IP会很慢，换成测出来的快IP能明显提速。工具本身是单个可执行文件，不需要额外的运行环境。",
      "explain": "Cloudflare是一家做CDN（内容分发网络）的公司，很多网站把内容放到它在全球各地的服务器上，访问时就近连最近的节点。但国内网络到不同Cloudflare节点的线路质量差别很大，同一个网站换个IP可能从转圈半天变成秒开，这个工具就是帮你把慢的IP挑出去。",
      "opinion": "如果他发现某个用了Cloudflare的网站或接口访问很慢，可以拿这个测一下换个IP试试，对日常写代码、查资料时偶尔的网络卡顿有点用；但大部分网站不一定能靠换IP提速，不是万能药，别指望装了它网速就全面变快。📱 手机上：能装——Releases里有现成的`cfst_linux_arm64.tar.gz`，是编译好的二进制，不用装Rust/Go工具链，下载解压直接跑命令就行。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux",
          "steps": [
            { "text": "用代理下载Linux ARM64版本的压缩包：", "code": "https_proxy=http://127.0.0.1:7890 wget -N https://github.com/XIU2/CloudflareSpeedTest/releases/latest/download/cfst_linux_arm64.tar.gz" },
            { "text": "解压：", "code": "tar -zxf cfst_linux_arm64.tar.gz" },
            { "text": "给执行权限：", "code": "chmod +x cfst" },
            { "text": "跑一次默认测速：", "code": "./cfst" }
          ],
          "done": "跑完会在当前目录生成`result.csv`，终端里也会打印出最快的几个IP"
        },
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "steps": [
            { "text": "打开[Releases页面](https://github.com/XIU2/CloudflareSpeedTest/releases/latest)，下载`cfst_windows_amd64.zip`" },
            { "text": "解压后双击`cfst.exe`运行", "after": "下载慢或失败就先开代理" }
          ],
          "done": "黑框里跑完测速，同目录下生成`result.csv`，前几行就是当前最快的IP"
        }
      ],
      "url": "https://github.com/XIU2/CloudflareSpeedTest"
    },
    {
      "emoji": "🛠",
      "repo": "toeverything/AFFiNE",
      "deploy": ["phone", "pc"],
      "title": "把笔记、白板和表格放进同一个本地优先的知识库",
      "lang": "TypeScript",
      "stars": "82,143",
      "today": "446",
      "body": "AFFiNE是一个开源笔记+知识库软件，定位是替代Notion（笔记资料库）和Miro（在线白板）。它把普通文档、无限画布白板、多视图表格整合在同一个软件里，数据可以先存在本地设备上，也支持多端同步；代码开源，想折腾的话能自己二次开发。",
      "explain": "Notion是国外很火的「笔记+资料库」软件，很多人用来记工作/学习笔记、搭个人知识库；Miro则是一块可以无限放大的在线白板，能把便签、图片、思维导图随手摆在一个大画面里理思路。AFFiNE想做的就是把这两种东西合在一起，再加上「本地优先」——意思是数据先存你自己设备，不是必须联网才能打开看。",
      "opinion": "他手上同时在学好几门东西，笔记和参考资料容易分散在不同地方，用这类工具能把各科笔记、思维导图、零散资料整理到一处，顺手建个白板理思路也方便；自带的AI写报告/提纲转PPT功能看个人需要，不是非用不可。免费本地自托管要用到Docker，没特别需求的话先用网页版或桌面版体验就够了。📱 手机上：能用——官方有网页版可以直接在手机浏览器打开试，不用装东西；有没有强制登录页面上没写清楚，打开跟着提示走就行，长期用建议注册个账号防止数据丢。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机（网页版，不用装）",
          "steps": [
            { "text": "手机浏览器直接打开 [AFFiNE 网页版](https://app.affine.pro)" }
          ],
          "done": "能新建文档或白板，正常编辑保存就算能用了"
        },
        {
          "title": "安装步骤 · 💻 电脑（Windows 桌面客户端）",
          "steps": [
            { "text": "打开[下载页面](https://affine.pro/download)，选Windows安装包下载" },
            { "text": "下载完成后双击安装包，按界面提示装完", "after": "下载慢或失败就先开代理" }
          ],
          "done": "打开后能看到新建文档/白板的欢迎界面就算装好了"
        }
      ],
      "url": "https://github.com/toeverything/AFFiNE"
    },
    {
      "emoji": "📚",
      "repo": "jaywcjlove/linux-command",
      "deploy": ["read"],
      "title": "600多个Linux命令的在线查询手册",
      "lang": "Markdown",
      "stars": "37,394",
      "today": "10",
      "body": "这是一个收录了600多个Linux命令用法的查询网站，每个命令都有参数说明和用法示例，带搜索功能。内容由社区整理和补充，作者说明不能保证百分百准确，查到关键操作建议再对照`man`或`--help`确认一遍。",
      "explain": "Termux本身就是一套Linux命令行环境，敲命令时经常会忘参数或者不确定某个命令具体怎么用，这类网站本质上是把官方的`man`文档（通常是英文、不好读）翻译整理成中文版的检索手册，查起来比啃英文文档顺手。",
      "opinion": "他平时在Termux里敲命令、写脚本，忘记某个命令的参数或者想确认某个用法时，可以上来搜一下当字典用，比直接查英文man page省事；但它是社区整理的内容，遇到版本差异或细节对不上时，还是以`man`命令或`--help`的输出为准。📱 手机上：就是个网页查询工具，手机浏览器直接打开就能用，不用装任何东西。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "浏览器打开官网搜命令：[jaywcjlove.github.io/linux-command](https://jaywcjlove.github.io/linux-command/)", "after": "国内访问主站有时很慢或打不开，可以换镜像站，比如 [linux.zenroly.com](https://linux.zenroly.com)" }
          ],
          "done": "搜到你要查的命令，能看到参数说明和示例就行"
        }
      ],
      "url": "https://github.com/jaywcjlove/linux-command"
    },
    {
      "emoji": "🎨",
      "repo": "1c7/chinese-independent-developer",
      "deploy": ["read"],
      "title": "看看其他中国独立开发者都在做什么项目",
      "lang": "Python",
      "stars": "62,492",
      "today": "39",
      "body": "这是一份收录中国独立开发者做的产品/项目的清单仓库，内容基本就是README里一长串的项目介绍加链接，没有特别细的分类导航。随手翻一翻能大致了解同类个人开发者都在往哪个方向做产品。",
      "explain": "「独立开发者」指的不是公司团队，而是一个人或几个人自己做产品、自己运营，有点像开个人小作坊；这份清单收的就是这类人做出来的东西。",
      "opinion": "他自己就是一个人做AI小工具加网站的独立开发者，翻一下这份清单能看看别人都在做哪类产品、有没有类似思路的工具，对找灵感或者看同行有点用；别指望它有系统的分类和质量把关，就是一份长列表，挑感兴趣的条目点进去看就行。📱 手机上：就是一份纯文字清单，手机浏览器打开GitHub页面翻README就行，不用装。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "浏览器打开仓库，翻README里的项目列表：[github.com/1c7/chinese-independent-developer](https://github.com/1c7/chinese-independent-developer)" }
          ],
          "done": "能看到一条条项目介绍和链接就对了"
        }
      ],
      "url": "https://github.com/1c7/chinese-independent-developer"
    }
  ]
};
