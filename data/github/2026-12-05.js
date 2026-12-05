DAILY_DATA["github/2026-12-05"] = {
  "date": "2026-12-05",
  "highlight": "今天最值得现在就动手试的是 `VoltAgent/awesome-design-md`——免费、零安装，复制一个文本文件到项目里，就能让AI写出来的页面配色排版规整很多，特别适合平时用AI写单文件网页的人。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "VoltAgent/awesome-design-md",
      "deploy": ["phone", "pc"],
      "title": "收集各大网站的设计规范文件，喂给AI能写出好看页面",
      "stars": "133,445",
      "week": "3,289",
      "body": "这是个纯文本合集，收集了Anthropic、GitHub、Vercel等几十个网站的`DESIGN.md`文件，每份用文字写清楚配色、字体、间距、组件风格。用法很简单：把看中的那份`DESIGN.md`复制到自己项目根目录，告诉AI编程助手照着这份规范写页面，不用自己一点点调颜色和字号。每个网站还配了预览页，浏览器打开就能看效果。",
      "explain": "`DESIGN.md`就是一份纯文字的设计说明书，跟代码没关系，AI读得懂也照着做，类似给装修师傅一份风格要求清单，而不是自己一点点抠颜色对不对。",
      "opinion": "他平时用AI写单文件HTML小工具，配色排版基本靠AI随手发挥，容易东拼西凑；把这份文件丢给AI当参考，出来的东西更像正式产品，试错成本几乎为零，值得直接拿来用。📱 手机上：能用——就是复制一段文字到项目目录里，Termux里打开网页把文件内容复制粘贴保存一下就行，不用装任何东西。",
      "install": [
        {
          "title": "使用步骤（不用装软件，手机电脑都一样）",
          "steps": [
            { "text": "打开仓库主页，进入`design-md`文件夹，找想模仿的网站，比如`github`或`anthropic`：", "code": "https://github.com/VoltAgent/awesome-design-md" },
            { "text": "点开对应文件（比如`design-md/github/DESIGN.md`），点右上角`Raw`看原始文本，全选复制" },
            { "text": "在自己的项目根目录新建一个文件，命名为`DESIGN.md`，把刚复制的内容粘贴进去保存" },
            { "text": "打开Claude Code之类的AI编程助手，跟它说照着`DESIGN.md`的风格写这个页面" }
          ],
          "done": "AI生成的页面配色、字体、间距看起来统一、像成品，而不是东拼西凑，就说明用上了"
        }
      ],
      "url": "https://github.com/VoltAgent/awesome-design-md"
    },
    {
      "emoji": "🤖",
      "repo": "andrewyng/openworker",
      "deploy": ["pc"],
      "title": "桌面版AI打工人，能写简报、扫代码、接Slack",
      "stars": "20,410",
      "today": "297",
      "body": "吴恩达（Andrew Ng）团队做的桌面AI助手，能通过MCP连Slack、邮箱、日历、GitHub这些常用工具，帮忙把资料整理成简报和报告、扫代码和依赖找安全问题，还能按时间表自动跑重复任务，比如每天生成一份简报。可以接任意模型的API Key，也能接Ollama这类本地模型。所有操作都要人审批，留有记录可查。",
      "explain": "MCP是让AI能直接连Slack、邮箱这些外部工具的通用接口，不用每个工具单独写一套对接代码，可以理解成给AI配了一把万能钥匙，但开哪个门还是人说了算，因为每次操作都要审批。",
      "opinion": "想体验AI按时间表自动干活、而不是每次手动问一遍的话，这个比较直观：设置好任务后它自己按点跑，结果发Slack或留记录，适合练手怎么把AI用到实际流程里；安全扫描这类高级功能效果如何不确定，建议先从简单的定时简报任务试起。📱 手机上：装不上——官方只给了Mac和Windows的桌面安装包，没有安卓版，从源码跑还要装完整的Node和Rust工具链，手机上走不通。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "官方目前只提供Mac（Apple Silicon）和Windows 10/11（64位）的现成安装包，没有Linux桌面包。",
          "steps": [
            { "text": "打开官网下载页，选Windows 10/11（x64）下载安装包：", "code": "https://openworker.com" },
            { "text": "安装包还没有代码签名，运行时Windows可能弹安全提示", "after": "不保证每台电脑都会弹；弹出的话点`更多信息`再点`仍要运行`就能继续装，这是Windows对未签名软件的常规拦截，不代表软件有问题" },
            { "text": "装完打开软件，进入设置里的`Models & Keys`，填入自己的模型API Key（比如OpenAI、Anthropic或别的支持的服务商），或者选本地模型" },
            { "text": "给它选一个工作文件夹并允许访问，之后就能在里面让它整理资料、写报告" }
          ],
          "done": "设置里能看到填的API Key保存成功，跟它说一句话能收到回复，就算装好了"
        }
      ],
      "url": "https://github.com/andrewyng/openworker"
    },
    {
      "emoji": "🤖",
      "repo": "langbot-app/LangBot",
      "deploy": ["cloud", "pc"],
      "title": "自己接模型API，搭一个24小时在线的聊天机器人",
      "lang": "Python",
      "stars": "19,368",
      "today": "22",
      "body": "开源的问答机器人框架，把大模型接到Discord、Telegram、企业微信、QQ、飞书等平台上，支持多轮对话、调用工具、挂知识库问答。国内外主流模型基本都能接，包括豆包、DeepSeek。提供一键安装脚本，也能用Docker部署在云服务器上长期跑。",
      "explain": "知识库问答（RAG）是先把自己的文档喂给机器人，有人提问时先去文档里找相关内容，再让大模型照着找到的内容组织语言回答，不是模型凭自己记忆瞎编。",
      "opinion": "想做自己的AI机器人、又不想从零写各平台的接入代码，这个能省不少事，接好豆包或DeepSeek的key基本就能用，拿来练手怎么搭一个真正能长期跑的Agent服务，比自己手写一套更快看到效果。📱 手机上：装不上——它是要长期挂着跑的服务端程序，官方没给Termux的安装方式，更适合放云服务器或电脑上24小时跑。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑 / ☁️ 云服务器（Windows PowerShell一键脚本）",
          "steps": [
            { "text": "打开PowerShell，运行一键安装脚本，会自动配好Python环境，不用自己先装：", "code": "irm https://langbot.app/install.ps1 | iex" },
            { "text": "装完后浏览器打开管理后台，跟着页面提示设置管理员账号：", "code": "http://localhost:5300", "after": "官方文档没写死默认账号密码，第一次打开按页面提示操作就行" },
            { "text": "想放云服务器24小时跑，也可以用Docker方式，要求服务器已经装好Docker：", "code": "git clone https://github.com/langbot-app/LangBot\ncd LangBot/docker\ndocker compose --profile all up -d", "after": "一键脚本和Docker选一种就行，不用两个都装" }
          ],
          "done": "浏览器打开`http://localhost:5300`能看到管理后台，再去后台配置一个模型的API Key，就能开始对话"
        }
      ],
      "url": "https://github.com/langbot-app/LangBot"
    },
    {
      "emoji": "🛠",
      "repo": "hiroi-sora/Umi-OCR",
      "deploy": ["pc"],
      "title": "离线免费OCR，扫描版PDF、截图文字一键识别",
      "stars": "49,227",
      "today": "33",
      "body": "免费开源的离线文字识别软件，能截图识别、批量识别图片，还能处理整本扫描版PDF，识别完能导出成带文字层、可以搜索复制的PDF。不用联网，不用注册账号。",
      "explain": "带文字层的PDF是把原来的扫描图片保留在底层，上面叠一层看不见但能选中、能搜索的文字，这样扫描件也能像普通电子书一样复制粘贴、搜关键词。",
      "opinion": "手里有扫描版教材、讲义的话，这个能把整本书变成能搜索、能复制文字的版本，省去手动打字；软件免安装，下载解压就能用，试错成本很低，值得留一个在电脑里备用。📱 手机上：装不上——官方只给了Windows和Linux的桌面版，没有安卓App，这类要在本地跑OCR引擎的软件目前只能放电脑上。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows，免安装直接用）",
          "steps": [
            { "text": "打开Releases页面下载最新的压缩包（`.7z`或`.7z.exe`自解压包）：", "code": "https://github.com/hiroi-sora/Umi-OCR/releases/latest", "after": "国内访问慢的话README里有蓝奏云的备用链接" },
            { "text": "解压：`.7z.exe`自解压包直接双击就能解压，不用额外装解压软件；普通`.7z`包需要先装支持这个格式的压缩工具" },
            { "text": "打开解压出来的文件夹，运行`Umi-OCR.exe`" },
            { "text": "也可以用Scoop包管理器装，先去`scoop.sh`装好Scoop，再执行：", "code": "scoop bucket add extras\nscoop install extras/umi-ocr", "after": "还有个`extras/umi-ocr-paddle`版本速度稍快，两个版本不要同时装，快捷方式会互相覆盖" }
          ],
          "done": "打开软件能看到识别界面，截一张图或拖一个PDF进去能跑出文字结果，就算装好了"
        }
      ],
      "url": "https://github.com/hiroi-sora/Umi-OCR"
    },
    {
      "emoji": "🎨",
      "repo": "maotoumao/MusicFree",
      "deploy": ["phone"],
      "title": "装个插件就能听歌的无广告播放器",
      "lang": "TypeScript",
      "stars": "29,148",
      "today": "65",
      "body": "开源免费的音乐播放器，支持Android和HarmonyOS，软件本身不内置任何音源，装插件才能搜歌、听歌，插件可以自己换，没有广告。",
      "explain": "插件在这里就是一小段代码，告诉播放器去哪搜歌、怎么播放，软件本身是个空壳，换一个插件源就等于换了一套音源，跟浏览器装扩展是类似的意思。",
      "opinion": "纯粹是个顺手的生活类工具，跟开发关系不大，装个官方给的插件源就能用，图个清爽无广告；要注意应用市场里搜到的同名App大多是冒充的广告软件，一定要从GitHub发布页或官方渠道下载。📱 手机上：能用——本来就是安卓APK，直接装就行。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机（Android APK）",
          "steps": [
            { "text": "打开发布页下载最新的APK（国内打不开就把网址里的`github`换成`gitcode`）：", "code": "https://github.com/maotoumao/MusicFree/releases", "after": "小米、华为、vivo等应用商店里同名的MusicFree是冒充的广告软件，别从应用商店装" },
            { "text": "在手机系统设置里允许安装来源不明的应用（不同品牌手机设置路径不一样，一般在安全或应用安装权限里），然后点开下载好的APK安装" },
            { "text": "打开App，进入侧边栏 → 插件管理 → 右上角添加插件 → 从网络地址安装，填官方示例插件源：", "code": "https://raw.gitcode.com/maotoumao/MusicFreePlugins/raw/master/plugins.json", "after": "来源不明的第三方插件不要装，有安全风险" }
          ],
          "done": "插件装完之后搜索框能搜到歌、点开能播放，就算装好了"
        }
      ],
      "url": "https://github.com/maotoumao/MusicFree"
    },
    {
      "emoji": "🎨",
      "repo": "Anduin2017/HowToCook",
      "deploy": ["read"],
      "title": "程序员写的家常菜教程，步骤比普通菜谱网站清楚",
      "stars": "104,543",
      "today": "29",
      "body": "开源的家常菜教程项目，作者嫌网上菜谱写法乱、步骤含糊，用更接近写文档的方式重新整理了一遍，按素菜、荤菜、水产、主食、汤粥等分类，每道菜的用量和步骤顺序都交代清楚。",
      "explain": "内容都是普通的Markdown文字文件，手机或电脑上随便一个能看文本的工具都能打开，不需要什么特殊软件。",
      "opinion": "跟开发没关系，纯粹图个实用和放松——步骤写得比一般菜谱网站清楚，照着做不容易翻车，适合换换脑子。不用装任何东西，打开网页就能看。📱 手机上：能看——就是打开网页看文字，手机浏览器直接访问就行。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "打开官方可视化网站直接看：", "code": "https://howtocook.aiursoft.com" },
            { "text": "或者直接在GitHub仓库的`dishes`文件夹里按分类翻Markdown文件：", "code": "https://github.com/Anduin2017/HowToCook" }
          ],
          "done": "打开网页能看到分类菜谱列表，点进去能看到完整步骤，就算找对地方了"
        }
      ],
      "url": "https://github.com/Anduin2017/HowToCook"
    }
  ]
};
