DAILY_DATA["github/2026-12-13"] = {
  "date": "2026-12-13",
  "highlight": "今天最值得花十分钟试的是 Ponytail —— 给 Claude Code 装一个「少写代码」的技能包，自测能减少一半代码量，装卸都是一行命令，成本很低。",
  "items": [
    {
      "emoji": "🤖",
      "repo": "DietrichGebert/ponytail",
      "deploy": ["phone", "pc"],
      "title": "给 AI 编程助手装的「少写代码」技能，校验和安全检查不会被精简",
      "lang": "JavaScript",
      "stars": "210,607",
      "today": "1,109",
      "body": "Ponytail 是给 Claude Code、Codex 这类编程 Agent 用的技能包，装上后它写代码时会刻意少写，省掉没必要的抽象和功能，但作者强调校验、报错处理、安全这几项不会被精简掉。README 里给了自测数据：开了这个技能平均少写 53% 的代码，花费也低 26%。",
      "explain": "「Agent」就是能自己跑命令、改文件的 AI 编程助手，Claude Code 就是一种。「技能」（Skill）是喂给它的一份使用说明，让它按某种风格干活，不改模型本身。这个技能相当于给它定了条规矩：「能不写的代码就不写」。",
      "opinion": "装上后相当于多了一个提醒：别把简单任务写复杂了，改完代码也顺手帮你做一遍检查。用 `/ponytail` 还能调强度，先用轻量档试几天，觉得吵再调小。免费、装卸都是一条命令，成本很低，值得试。📱 手机上：Termux 里能用的 Claude Code 本身支持装插件，这个技能包只是几份文字说明，不涉及要编译的东西，应该能装。",
      "install": [
        {
          "title": "安装步骤 · 📱 手机 Termux / 💻 电脑（都在 Claude Code 里装）",
          "steps": [
            { "text": "打开 Claude Code，添加这个技能市场：", "code": "/plugin marketplace add DietrichGebert/ponytail" },
            { "text": "装技能包：", "code": "/plugin install ponytail@ponytail" },
            { "text": "（可选）设置强度，先用轻量档试几天：", "code": "/ponytail lite", "after": "改成 `full` 或 `ultra` 更激进，`off` 关掉" }
          ],
          "done": "再让它改一段代码，输出里能看到 ponytail 的状态提示，就是装上了。"
        }
      ],
      "url": "https://github.com/DietrichGebert/ponytail"
    },
    {
      "emoji": "📚",
      "repo": "linjiejim/ohmwork",
      "deploy": ["phone", "pc"],
      "title": "能动手拨滑块学电路，从电学基础讲到单片机",
      "lang": "TypeScript",
      "stars": "1.7k",
      "body": "Ohmwork 是一套免费的交互式电路课程网站，57 节课分 5 个阶段、13 章，从电流、电压、欧姆定律这些基础讲起，一路讲到半导体、模拟电路、数字逻辑、单片机，还带 Arduino、Raspberry Pi Pico、ESP32 这几块常见开发板的实操讲解。打开网页直接学，不用注册。",
      "explain": "欧姆定律是电路里最基础的一条公式：电压等于电流乘以电阻，懂这条基本能看懂大部分简单电路。半导体、模拟电路这些是弱电（电子）方向的内容，跟配电、接触器那套强电考证内容不是同一个分支，但底层的电学概念是通用的。",
      "opinion": "这个更偏电子/弱电基础，跟电工考证的强电内容方向不完全一样，但「电压电流电阻怎么算」「交流直流的区别」这类底层概念通用，拿来补基础知识不冲突。而且是边拖滑块边看变化的仿真，比纯文字教材直观，想巩固基础可以当课外读物翻一翻，不想花时间也不影响正事。📱 手机上：就是个网页，手机浏览器直接打开就能用，不用装任何东西。",
      "install": [
        {
          "title": "打开方式 · 📱 手机 / 💻 电脑",
          "steps": [
            { "text": "浏览器直接打开网址：", "code": "https://ohmwork.linjiejim.com" }
          ],
          "done": "页面加载出可以拖动调节的电路图，就能直接开始点着学。"
        }
      ],
      "url": "https://github.com/linjiejim/ohmwork"
    },
    {
      "emoji": "🛠",
      "repo": "iDvel/rime-ice",
      "deploy": ["pc"],
      "title": "开源中文拼音输入法配置，带emoji、生僻字、日期速记",
      "lang": "Lua",
      "stars": "20,649",
      "today": "12",
      "body": "Rime-ice 是给「中州韵」（Rime）输入法引擎用的一份现成配置，内置长期维护的词库，支持全拼、双拼，还能打emoji、农历日期、常见度量单位这些花样功能，配置文件注释很全，想改也看得懂。装好之后就是换了一套更干净的拼音输入法。",
      "explain": "Rime 本身只是个「引擎」，相当于一个没装词库的空壳，平时说的「小狼毫」是它在 Windows 上的名字，得自己配一套词库和规则才好用，rime-ice 就是别人已经配好、能直接用的那一份。",
      "opinion": "如果现在用的是系统自带输入法，换这个主要图词库干净、没广告、能自己改规则，对打字速度本身帮助有限，更偏洁癖/折腾向，不是刚需。电脑上愿意折腾一次，装好基本就不用再管了。📱 手机上：安卓常见的输入法框架都用不上这份配置，README 只提到一个小众的 Fcitx5 安卓版，大概率装不上，不标。",
      "install": [
        {
          "title": "安装步骤 · 💻 电脑（Windows）",
          "intro": "下面是 Rime 官方的标准装法，具体菜单位置以 [rime.im](https://rime.im) 官网教程为准。",
          "steps": [
            { "text": "装 Windows 版 Rime 输入法引擎「小狼毫」：", "after": "下载地址 [rime/weasel releases](https://github.com/rime/weasel/releases)，装完能在输入法列表里切换出「中」" },
            { "text": "下载 rime-ice 配置包：", "after": "打开 [iDvel/rime-ice releases](https://github.com/iDvel/rime-ice/releases)，下载最新的 zip" },
            { "text": "清空 Rime 用户文件夹，把 zip 解压进去，再右键输入法图标选「重新部署」：", "after": "不保证一次就成；部署失败一般是文件夹没清空或版本不对，具体排查步骤 rime.im 官网有" }
          ],
          "done": "切换到这个输入法，打字能打出 emoji、生僻字这些，就是配置生效了。"
        }
      ],
      "url": "https://github.com/iDvel/rime-ice"
    },
    {
      "emoji": "🛠",
      "repo": "whyour/qinglong",
      "deploy": ["cloud"],
      "title": "开源定时任务面板，Python/JS/Shell脚本一个网页管到底",
      "lang": "JavaScript",
      "stars": "20,168",
      "today": "1",
      "body": "青龙面板是个自建的定时任务管理系统，能跑 Python3、JavaScript、Shell、TypeScript 写的脚本，任务列表、环境变量、运行日志都在一个网页后台里管，不用自己写 crontab 再去服务器上翻日志。",
      "explain": "这类工具本质是给「定时任务」配了个可视化的管理界面：平时可能是在服务器上写一条 crontab 规则让脚本自动跑，青龙把这些脚本、它们的运行时间、跑出来的日志，全放进一个网页里，点点鼠标就能改时间、看结果、关掉某个任务。",
      "opinion": "以后租一台能跑 Docker 的云服务器，拿它来管理自己写的定时脚本（抓数据、发提醒之类）会比手写 crontab 省心很多，尤其是出错了能直接在网页上看日志，不用登服务器翻文件。现在没有合适的云服务器就先收藏，等需要再装。📱 手机上：要 Docker，Termux 没有，装不上，不标。",
      "install": [
        {
          "title": "安装步骤 · ☁️ 云服务器",
          "steps": [
            { "text": "服务器上装好 Docker 后，拉镜像：", "code": "docker pull whyour/qinglong:latest" },
            { "text": "启动容器，把面板映射到 5700 端口（`/path/to/ql/data` 换成自己要用的目录）：", "code": "docker run -d \\\n  -v /path/to/ql/data:/ql/data \\\n  -p 5700:5700 \\\n  --name qinglong \\\n  whyour/qinglong:latest" },
            { "text": "浏览器打开面板，第一次登录照着提示设置管理员账号密码：", "after": "地址是 `http://服务器IP:5700`，具体步骤官方文档 [qinglong.online](https://qinglong.online) 有" }
          ],
          "done": "能登进面板看到任务列表页面，就算装好了。"
        }
      ],
      "url": "https://github.com/whyour/qinglong"
    },
    {
      "emoji": "🎨",
      "repo": "Anduin2017/HowToCook",
      "deploy": ["read"],
      "title": "程序员写的下厨指南，菜谱精确到克数和分钟",
      "stars": "104,728",
      "today": "30",
      "body": "这是个纯文字的菜谱合集，按蔬菜、肉类、海鲜、早餐、主食等分类，每道菜写清楚具体的用料克数、下锅顺序、火候和时间，作者的出发点是「网上菜谱太模糊，照着做总失败」。内容都是开源协作攒出来的，谁都能提交改进。",
      "explain": "标题里的「程序员指南」只是个说法，不是要懂代码才能看懂，菜谱本身跟编程没关系，就是写菜谱的人习惯把步骤写得跟说明书一样精确、不含糊。",
      "opinion": "照着做出来失败率确实比随便搜的菜谱低，因为步骤写得够具体（比如几克盐、几分钟），不用猜。忙的时候挑个「快手菜」分类看看，比点外卖省钱也健康点，纯粹生活向的东西，不涉及技术，喜欢下厨就收藏，不喜欢就跳过。📱 手机上：就是网页看文字，手机浏览器直接打开，不用装。",
      "install": [
        {
          "title": "怎么看（不用安装）",
          "steps": [
            { "text": "浏览器直接打开网页版菜谱：", "code": "https://howtocook.aiursoft.com/" }
          ],
          "done": "点开任意一道菜能看到具体步骤和用料，就能照着做。"
        }
      ],
      "url": "https://github.com/Anduin2017/HowToCook"
    }
  ]
};
