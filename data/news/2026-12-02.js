DAILY_DATA["news/2026-12-02"] = {
  "date": "2026-12-02",
  "highlight": "今天能交叉核实、确实发生在过去一两天内的全新AI新闻不算多，挑了3条看点最集中的：Anthropic用未对外发布的Claude模型，在后量子加密的数学基础里找到一处理论性弱点（多方独立复核后说对现实系统没有影响）；OpenAI和AWS在亚马逊年度大会re:Invent上宣布扩大合作，网络安全模型和「专人进驻」服务是重点；欧盟《AI法案》两项新规今天正式生效，直接禁止AI「一键去衣」类换脸色情应用。",
  "items": [
    {
      "emoji": "🛡️",
      "title": "Anthropic的AI在后量子加密里找到理论弱点",
      "body": "Anthropic于11月30日发布了四篇关于格密码学（lattice cryptography）的论文，其中一篇披露：公司内部尚未对外发布的Claude模型协助找到了一种量子算法，理论上能比已知方法更快地解开ML-KEM和ML-DSA这两套美国NIST后量子加密标准背后的部分数学难题。Anthropic和外部专家都强调，这不是对加密的真正破解，对现有系统没有实际影响；另外三篇论文的结论方向相反，进一步确认了格密码学整体安全性没有被削弱。Anthropic组织的外部密码学家组成的「密码学事件审查组」复核后，也没有发现针对主流格密码学的经典或量子攻击有实质进展。Anthropic和审查组仍建议继续使用ML-KEM、ML-DSA，并采用「混合加密方案」，保持系统能随时切换加密算法的「密码敏捷性」。这是Anthropic今年7月用早期Claude模型预览版发现HAWK、AES相关理论弱点之后的后续研究。",
      "explain": "「后量子加密」是为了应对未来量子计算机可能破解现在常用加密方式而设计的新一代加密标准，ML-KEM和ML-DSA是美国官方选定的两套主要标准，很多系统已经或准备切换到它们，所以这两套标准一旦真出问题，影响面会很大。「格密码学」是这类新标准背后用的一套数学工具，可以理解成给加密大厦打地基的材料，这次说的是AI在检验地基材料的数学性质时，找到了一条理论上更短的解题路径，但这条路离真能用来破解你的数据还差得很远，更接近「发现理论上存在更短的路，但路还没修出来、也没人能走通」。",
      "opinion": "这条新闻本身不用慌：多方独立密码学家复核后都确认对现有系统没有实际威胁，你用豆包、DeepSeek这些国产API时走的加密协议也不受影响，不需要现在就去改什么配置。真正值得留意的是方法论——Anthropic是拿自己未公开的内部模型去做这类高难度数学研究的，说明头部实验室已经把最强的模型优先用在「帮人类做研究」上，而不是第一时间开放给付费用户，这也侧面说明你能调到的公开API版本，往往不是公司手里最强的那个。另外，发现问题和复核问题的材料大半都来自Anthropic自己，独立审查组的独立性该打多少折扣，报道里没细说，值得保留一份谨慎。",
      "sources": [
        { "name": "gHacks", "url": "https://www.ghacks.net/2026/12/01/anthropics-ai-found-a-theoretical-weakness-in-post-quantum-encryption-but-encryption-is-not-broken/" },
        { "name": "CyberInsider", "url": "https://cyberinsider.com/anthropic-claude-quantum-algorithm-post-quantum-cryptography/" }
      ]
    },
    {
      "emoji": "🤖",
      "title": "OpenAI与AWS扩大合作，推网络安全模型",
      "body": "在亚马逊云服务（AWS）年度大会re:Invent上，OpenAI和AWS于12月1日宣布扩大合作。双方把OpenAI新一代网络安全模型（Daybreak Red/GPT-6 Cyber系列，稍后还会上线GPT-6.2 Cyber版本）接入Amazon Bedrock，供通过OpenAI「可信网络防护」（Trusted Access for Cyber）项目审核的客户使用；OpenAI还承诺向电力、医疗等关键基础设施行业的AWS客户，提供最多2500万美元由OpenAI出资的AWS使用额度。AWS还把自家的自动化安全服务AWS Continuum，和OpenAI的Daybreak网络安全产品线打通。双方同时宣布会派出分别来自AWS、OpenAI和OpenAI Deployment Company的「前线部署工程师」小组，进驻客户自己的AWS环境、用客户自己的数据和系统，帮客户把AI项目落地到生产环境。OpenAI CEO Sam Altman以录制视频形式出镜，与AWS CEO Matt Garman一起做了主题演讲。这是今年2月亚马逊承诺向OpenAI投资最多500亿美元、双方同时在已有380亿美元协议基础上再把AWS云算力采购规模追加1000亿美元（为期8年）之后，两家公司关系的最新进展。",
      "explain": "「网络安全模型」是专门训练来帮企业防黑客、查漏洞的AI模型，和你平时聊天用的通用模型不是一回事；因为这类模型本身也可能被坏人拿去研究怎么攻击系统，OpenAI一直把它限定在通过审核的「网络防御方」手里，不对普通用户开放。「Amazon Bedrock」是亚马逊云上一个让企业调用各家大模型的平台，国内很多出海产品也会通过类似云平台接入OpenAI、Anthropic这些模型，而不是直接找这些公司签约。「前线部署工程师」说白了是厂商派人常驻到客户公司，帮客户把AI工具真正用起来——这通常意味着这笔生意的客户是大企业，不是普通开发者。",
      "opinion": "这条和你直接相关的部分不多：你用的是豆包、DeepSeek这类国产模型，走的也不是Bedrock这条线，网络安全模型目前也只对企业级的「网络防御方」开放，普通开发者拿不到。但背景值得知道——OpenAI一边继续受制于和微软Azure的既有协议，一边把越来越多业务搬到亚马逊AWS上做，说明头部模型公司正从「绑定一家云」转向「多云都要占坑」，这类合作消息本质上是商业资源和云算力的角力，不是模型能力上的突破，不用对它抱特别期待。",
      "sources": [
        { "name": "GeekWire", "url": "https://www.geekwire.com/2026/sam-altman-makes-aws-cameo-as-amazon-and-openai-expand-cybersecurity-partnership/" },
        { "name": "Crypto Briefing", "url": "https://cryptobriefing.com/openai-aws-expand-partnership-reinvent/" }
      ]
    },
    {
      "emoji": "⚖️",
      "title": "欧盟AI法案今日起禁AI「一键去衣」应用",
      "body": "欧盟《人工智能法案》配套的「数字综合法案」（Regulation (EU) 2026/1744）里两项规定，从12月2日（欧盟当地时间，也就是今天）起正式生效。第一项：在2026年8月2日之前就已经上市的生成式AI系统，此前获得的「过渡期」到今天截止，之后必须满足法案第50(2)条要求的「机器可读标识」义务，也就是要在生成内容里嵌入机器能识别的标记，证明内容是AI生成的；8月2日之后新上市的系统则一直没有这个过渡期。第二项：法案第5条新增的禁止性规定正式生效，明确禁止提供或使用能生成、篡改「未经同意的私密图像」或儿童性虐待材料的AI系统，通常被称为「一键去衣」（nudifier）的应用首当其冲。此前已经签署欧盟「透明度行为准则」的公司，还要在2027年2月2日前，再建一套各家系统能互通查验的水印检测机制。",
      "explain": "「机器可读标识」不是你肉眼能看到的那种「AI生成」字样水印，而是藏在图片、视频文件里、专门给机器（比如平台审核系统）识别用的标记，普通人直接看文件基本看不出来；可见的「AI生成」标签欧盟从今年8月就已经要求了，这次是机器可读标识这块的「免罚期」到期。「一键去衣」应用是指专门用AI把照片里人物的衣服P掉、伪造裸体或私密画面的工具，这次新规直接把开发和提供这类工具列为违法。欧盟的AI监管一向比较早、比较细，这次生效的几条规则主要针对色情伪造和内容标识这两类具体危害，不是针对所有AI公司的一次性全面新规矩。",
      "opinion": "这条和你本身关系不大——你做的是实用小工具，不是生成图片视频的产品，欧盟法案管的也是在欧盟境内提供服务的公司，不会直接约束你给国内用户做的东西。但如果你以后做的产品里带图片/视频生成功能、又想卖给欧洲用户，这条规则就是一条硬杠杠：踩中「一键去衣」这类功能不是罚款了事，是直接被认定违法提供服务。更值得参考的是监管思路本身——欧盟越来越倾向于「具体场景一个个立规矩」（色情伪造、儿童相关内容、标识要求），而不是等一部大而全的AI法律，这个节奏和国内这几年的监管动作有点像，值得留意。",
      "sources": [
        { "name": "Cloud Security Alliance", "url": "https://labs.cloudsecurityalliance.org/research/csa-research-note-eu-ai-act-article50-watermarking-deadline/" },
        { "name": "CASRAI", "url": "https://casrai.org/news/eu-ai-act-2-december-2026-obligations-article-50" }
      ]
    }
  ]
};
