DAILY_DATA["news/2026-12-04"] = {
  "date": "2026-12-04",
  "highlight": "今天国内外独家突发新闻不算多，挑了4条过去一两天内确认、之前没写过的进展：黄仁勋结束闭门质询后，12月3日公开出席参议院听证会，同时商务部长卢特尼克被曝临阵拒绝12月10日的听证、参议员已放话要动用传票；微软、谷歌、OpenAI、Anthropic等8家公司联合呼吁加快升级「后量子加密」，是对前几天Anthropic那项发现的后续表态；另外亚马逊发布了开源大模型Ergo，AWS也推出了用数学逻辑管住AI智能体的Greenlight预览版，这两条都是12月1日在亚马逊年度大会re:Invent上公布的。",
  "items": [
    {
      "emoji": "⚖️",
      "title": "黄仁勋公开听证，商务部长被曝拒绝作证遭传唤威胁",
      "body": "继12月1日、2日接受国会两个委员会闭门质询后，黄仁勋12月3日上午又在参议院银行委员会就「保护美国AI优势：出口管制监督」举行的公开听证会上作证，是当场唯一证人。他在此前提交的证词里重申，过于严格的出口管制可能把中国市场拱手让给华为等本土竞争者，让对方获得发展替代技术的空间，并表示自己从未向Alice Huang提供过英伟达的敏感信息，英伟达没有违反任何出口管制或国家安全法律。几乎同时，共和党参议员约翰·肯尼迪12月初对媒体透露，原定12月10日就英伟达芯片对华出口问题到同一个委员会作证的商务部长卢特尼克，已经改口「不愿意」出席——此前他的发言人还说他是「主动自愿」答应作证的。肯尼迪说如果提案交付表决，他会投票支持对卢特尼克发出传票；委员会主席蒂姆·斯科特此前已就「有关英伟达和商务部角色的最新报道引发的国家安全担忧」致信卢特尼克本人，截至目前商务部和委员会都未就此置评。",
      "explain": "参议院银行委员会是国会里专门管金融和相关国家安全议题的常设委员会，这次是公开听证，和黄仁勋之前接受的「闭门」质询不一样，问答任何人都能查到记录。「传票」（subpoena）是国会可以动用的强制手段，一旦真正发出，被传唤的人原则上必须到场，拒绝可能面临藐视国会的法律后果，不过传票最终能不能真把人逼到场，往往还要看政治博弈。卢特尼克作为商务部长，正是英伟达芯片能不能卖去中国这件事的最终拍板人之一，他缺席听证，等于让国会少了一个能直接追问这件事的对象。",
      "opinion": "黄仁勋愿意公开出席听证，多少是在摆出「我没什么要藏」的姿态，但商务部长临阵不出席反而更让人起疑——如果芯片出口决策真的干净，照理没理由躲着国会。这场拉锯说到底还是「英伟达最先进的芯片能不能卖给中国」这个老问题，跟你做LLM应用关系不大，但如果你平时关心国内能不能买到便宜的海外算力、或者英伟达股价波动，这条线接下来怎么收场值得继续盯着，它可能直接牵动出口管制是松是紧。",
      "sources": [
        { "name": "RealClearPolitics", "url": "https://www.realclearpolitics.com/technology/video/watch-live-nvidia-ceo-jensen-huang-testifies-before-senate-banking-committee-on-us-export-controls-2026-12-03" },
        { "name": "HotHardware", "url": "https://hothardware.com/news/what-nvidia-ceo-huang-told-congress-about-china-chips-and-spy-claims" },
        { "name": "Axios", "url": "https://www.axios.com/2026/12/01/nvidia-china-commerce-secretary-howard-lutnick-testify" }
      ]
    },
    {
      "emoji": "🛡️",
      "title": "八家科技巨头联合呼吁加速升级「后量子加密」",
      "body": "12月2日，微软、谷歌、OpenAI、Anthropic又和亚马逊、苹果、Cloudflare、甲骨文一起发了一份联合声明，呼吁各机构加快把现在用的加密方式换成NIST（美国国家标准与技术研究院）已经定好的「后量子加密」标准，这是对前几天Anthropic披露自己用一个未对外发布的Claude模型、在后量子加密的数学基础里找到一处理论弱点之后的后续表态。美国网络安全副总监办公室、NSA、CISA三家政府机构同一天也表态，确认确实有美国的AI公司私下报告了「影响部分现用加密算法的新发现」，但没有点名哪个具体系统被攻破，结论是「目前的AI进展还不构成立即且大范围的威胁」。联合声明方说，Anthropic这次找到的量子算法只是和某些加密数学问题相关，并不能让攻击者绕开NIST现行标准真正破解加密。",
      "explain": "「后量子加密」是专门为了防量子计算机破解而设计的新一代加密算法，现在互联网上几乎所有加密通信用的还是老办法，一旦量子计算机真的强大到能破解它，现在传的数据理论上就可能被倒着解开。这次几家公司一起呼吁换算法，核心理由叫「现在截获、以后解密」（harvest now, decrypt later）：对手现在就能把加密过的数据偷偷存起来，等量子计算机够强了再慢慢破解，所以越早换新算法，越早能堵住这条路，等「量子计算机真出现那天」再换就晚了。",
      "opinion": "这事离普通LLM应用开发者有点远——换加密算法是云厂商、浏览器厂商、操作系统厂商要操心的基础设施活，不用你自己动手。但值得留意的一点是，这次是AI公司自己用模型发现了可能影响加密安全的数学问题，说明「AI能不能帮着破解加密」已经从理论担忧变成了真实在发生的事。几家AI大厂一边联合敲警钟、一边又反复强调「不是紧急威胁」，这个措辞挺微妙，既想显得负责任，又不想被过度解读成「已经能破解加密了」引发恐慌，这中间的分寸是公司自己把握的，建议别全信也别全不信。",
      "sources": [
        { "name": "GBHackers", "url": "https://gbhackers.com/microsoft-google-openai-and-anthropic-quantum-safe-encryption" },
        { "name": "Defense One", "url": "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/" },
        { "name": "Nextgov", "url": "https://www.nextgov.com/cybersecurity/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417476/" }
      ]
    },
    {
      "emoji": "🚀",
      "title": "亚马逊发布万亿参数开源大模型Ergo",
      "body": "亚马逊12月1日发布了Ergo，是公司内部自研的第一个开源权重大模型，参数规模达1.1万亿（MoE混合专家架构），主打需要长时间、多步骤才能完成的任务，尤其是写代码类的AI智能体场景。亚马逊称Ergo配合自家Bedrock平台和Trainium3芯片，每秒能输出400多个token，开启「turbo模式」后能冲到约2200个token每秒，AWS芯片业务副总裁Ron Diamant称这个速度「夸张」。企业可以直接从Hugging Face下载模型权重，在自己的服务器上用SGLang或vLLM跑起来，也可以拿自己的数据继续微调，目前已经能配合Claude Code、Codex、Kiro等常见编程智能体工具使用。不过在亚马逊自己公布的编程类基准测试里，月之暗面的Kimi K3.1 Pro在12项里有8项分数更高，亚马逊的说法是Ergo是「美国公司做的开源权重模型里」最强的编程智能体模型，没有说是全球最强。",
      "explain": "「开源权重」（open-weight）是指模型训练好之后把参数文件公开让人下载，谁都能拿去自己的服务器上跑，不用通过亚马逊的API调用——这和OpenAI、Anthropic那种「只能调API、看不到模型内部」的闭源模式不一样。亚马逊这次强调的「长时间任务」，说的是那种需要模型自己拆解步骤、一步步执行、中间不断检查对不对的工作（比如改一个大代码库里的bug），跟平时随口问一句就能答完的问题不是一回事，对模型「长时间不跑偏」的要求更高。",
      "opinion": "对你来说，Ergo目前的意义主要是「又多了一个可以自己部署、不用把代码交给闭源厂商看」的选项，但它宣传的速度优势是跑在AWS自家芯片上才有的，脱离AWS环境到底好不好装、好不好用，现在还没人独立验证过。亚马逊自己选的对比基准、自己念的最快速度都是「自己说的」，反倒是「Kimi K3.1 Pro在多数基准上更强」这条是外部能查到的硬指标，值得多信一点。如果你平时用的是豆包、DeepSeek这类国产API，这次发布跟你关系不大，但说明「开源大模型打代码智能体」这条路径，现在是中美两边都在抢的赛道。",
      "sources": [
        { "name": "TechCrunch", "url": "https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/" },
        { "name": "IT Pro", "url": "https://www.itpro.com/artificial-intelligence/generative-ai/aws-unveils-amazon-ergo-a-new-open-weight-ai-model-for-agentic-coding-tasks" }
      ]
    },
    {
      "emoji": "🛡️",
      "title": "AWS推出Greenlight，用数学逻辑管住AI智能体",
      "body": "AWS 12月1日在年度大会re:Invent上发布了Greenlight预览版，官方说法是「首个这类自动推理服务」，用来管住AI智能体，防止它越权行事。用法是企业用大白话写规则（比如「退款不能超过500美元」），Greenlight把这些规则转换成严格的数学逻辑表达式，放在智能体「思考」的框架之外单独运行——智能体本身看不到也改不了这些规则，每一步动作都会先被检查，一旦违反规则就会被直接拦下。它还会观察智能体平时的行为，主动给团队提改进规则的建议，由人确认是否采纳。目前Greenlight还在预览阶段，可以配合Kiro、Claude Code、Codex这些工具使用，达美航空、LoanLogics等公司已表示会尝试接入。",
      "explain": "AWS说的「自动推理」（automated reasoning）是用数学方法去证明或推翻一个判断，而不是靠测试去碰运气——普通的软件测试像是挑几种常见情况试试看有没有出错，自动推理则更像解数学题，把所有可能的情况都纳入计算，证明「这条规则在任何情况下都不会被绕过」。AWS说自己把这套方法用在云安全产品上已经十几年了，这次是把它搬来管控AI智能体。",
      "opinion": "这条新闻和你自己做的LLM应用工具关系不算直接，但方向值得留意：现在给AI智能体开权限、让它自己调用工具决定下一步做什么，出问题（比如乱删文件、乱发消息）的风险是实打实存在的，行业现在想的办法不是「教模型更小心」，而是在它外面加一层「不管模型怎么想，规则说不能做就是不能做」的硬性拦截。如果你以后给自己的小工具接上能真正执行操作的智能体功能（比如自动发邮件、自动改数据库），这种「规则写在模型外部、模型绕不开」的思路比单纯调教prompt靠谱，值得借鉴，不一定非得用AWS这一套。",
      "sources": [
        { "name": "About Amazon", "url": "https://aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents" },
        { "name": "Fierce Network", "url": "https://www.fierce-network.com/cloud/aws-greenlight-and-context-aim-keep-ai-agents-accurate-and-check" }
      ]
    }
  ]
};
