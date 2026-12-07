DAILY_DATA["news/2026-12-07"] = {
  "date": "2026-12-07",
  "highlight": "今天选了6条偏商业和技术向的新闻，国内动态没搜到过去一两天内的新鲜消息：OpenAI把常驻智能体dots推给全球ChatGPT Plus用户；SpaceX旗下AI编程工具Cursor今天正式改名为Grok Build；AI编程公司Cognition和推理托管公司Baseten同一天（12月3日）各融了30亿美元，估值分别冲到780亿和300亿美元；谷歌新增了一个能单独关闭搜索记录训练AI的开关；另外IBM和港中文的研究提醒，给大模型做善意的行为微调也可能意外削弱安全防护。",
  "items": [
    {
      "emoji": "🤖",
      "title": "OpenAI给ChatGPT Plus开放智能体dots",
      "body": "OpenAI在12月2日宣布，原本只开放给Pro和企业高级版用户的常驻智能体dots，现在向全球所有ChatGPT Plus用户推送，覆盖范围也扩大到欧盟、英国和瑞士。dots是一个能在后台持续工作、替用户处理待办事项的智能体，目前在Plus、Pro、Business Standard/Premium套餐里都能用，企业版（Enterprise）默认开启。推送是按账号逐步放量的，官方说联系客服也不能提前拿到。眼下只有美国的Plus、Pro用户能让dots通过ChatGPT Wallet直接完成购买，而且每一步下单都需要用户单独确认。",
      "explain": "「常驻智能体」和平时的聊天机器人的区别是：你问一句它答一句的是普通聊天，而dots可以自己在后台一直盯着一件事、按步骤往前推进，不用你每次都在场催它。这次扩大范围的意义是，以前这类能力只给高价套餐的用户，现在普通的20美元/月Plus套餐用户也能用。欧盟、英国、瑞士之前被排除在外，大概率跟当地的数据隐私监管要求有关，现在被纳入说明相关合规问题处理得差不多了。",
      "opinion": "这是一个值得借鉴的产品设计：让智能体自己干活，但涉及花钱的每一步都要用户点头确认，这个「自主执行+关键节点人工确认」的分工，如果你自己做的AI工具涉及自动下单、自动操作账户之类的功能，这个思路可以直接抄。目前支付功能只对美区开放，大概率是支付合规和风控没铺开，短期内国内读者用不上这块；功能是分批推送，没看到自己账号别急，不是bug。",
      "sources": [
        { "name": "TechCrunch", "url": "https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/" },
        { "name": "Techloy", "url": "https://www.techloy.com/brief/openai-expands-dots-agents-to-chatgpt-plus-users-globally-168x5d1/" }
      ]
    },
    {
      "emoji": "🤖",
      "title": "AI编程工具Cursor改名为Grok Build",
      "body": "SpaceX旗下xAI今年8月完成对AI编程工具Cursor大约600亿美元的全股票收购，11月30日官方宣布Cursor正式改名为「Grok Build」，桌面应用和命令行工具统一到新品牌下。从12月7日（也就是今天）起，用户在Slack、GitHub等平台原来用@Cursor的提醒方式要改成@Build。官方说新版重写了Agents窗口，响应速度比旧版快了大约3倍，但这是官方自己的说法，没有看到第三方测试数据支撑。据报道，Anthropic、Google等第三方模型目前仍然可以在Grok Build里继续调用。",
      "explain": "换名字不代表换血统——虽然Cursor现在归属xAI，但第三方大模型据报道还保留在模型选单里，不是说以后只能用马斯克自家的Grok模型。另外要提一个历史遗留问题：今年7月有安全研究员发现，旧版Cursor在某个隐私开关关闭的情况下，会把用户完整的代码仓库上传到xAI，这个问题现在有没有修，报道里没有确认。",
      "opinion": "如果你平时在用Cursor（现在叫Grok Build）写代码，换皮本身不影响使用，但那个「代码仓库被上传」的历史问题没有确认修复，建议自己去翻一下隐私设置，别假设默认配置是安全的。「响应速度快3倍」是厂商自己的宣传数字，没有独立测评佐证，当个参考就行，别当真实性能指标。",
      "sources": [
        { "name": "The New Stack", "url": "https://thenewstack.io/spacex-cursor-grok-build/" },
        { "name": "Dealroom", "url": "https://dealroom.co/news/177300-spacex-folds-cursor-into-grok-build-after-60b-deal/" }
      ]
    },
    {
      "emoji": "💰",
      "title": "AI编程公司Cognition融资30亿美元，估值780亿",
      "body": "做AI编程智能体Devin的公司Cognition在12月3日宣布完成超过30亿美元融资，估值达780亿美元，由Founders Fund、General Catalyst、Lightspeed、Khosla Ventures、Avenir等机构领投。这是Cognition今年内的第三轮融资：2025年9月融资4亿美元时估值102亿美元，2026年5月融资10亿美元时估值260亿美元，9月融资20亿美元时估值480亿美元，三轮加起来融资总额超过60亿美元。Cognition自己说公司的年化收入（run rate）已经超过14亿美元，但这个数字是公司自称，没有经过独立审计。",
      "explain": "「年化收入run rate」是把最近一两个月的收入乘以12推算出来的数字，不是经过审计的真实年收入，可能偏高也可能后面掉下来，波动比财报数字大得多。估值能在7个月里翻3倍，背后是投资人在赌AI编程工具会替代掉程序员大量日常写代码的工作，这是一个押注未来、而不是现在已经验证的判断。",
      "opinion": "Devin是AI编程智能体这条赛道里关注度很高的产品，和不少开发者用的编程工具是竞品关系。这种短时间连续几轮、估值猛涨的融资节奏，更多反映的是资本对AI编程赛道的热钱涌入，而「年化收入」这类自称数字本身就该打折看，不代表公司已经稳定赚到这么多钱。短期内这笔钱不会直接改变普通开发者能用到的产品形态或者定价，但说明这个赛道还在烧钱扩张期，继续有补贴和免费额度也不奇怪。",
      "sources": [
        { "name": "Dealroom", "url": "https://dealroom.co/news/178675-cognition-raises-3b-at-a-78b-valuation-tripling-its-price-in-seven-month/" },
        { "name": "Techloy", "url": "https://www.techloy.com/brief/ai-coding-startup-cognition-raises-3b-at-78b-valuation-qqjxuv/" }
      ]
    },
    {
      "emoji": "💰",
      "title": "AI推理托管公司Baseten融资30亿美元",
      "body": "帮企业部署和运行AI模型的推理托管服务商Baseten在12月3日宣布完成30亿美元的Series G融资，估值达300亿美元，由Sands Capital和Altimeter Capital领投，Nvidia、CapitalG等参投。这个估值是今年6月上一轮（Series F，估值130亿美元）的约2.3倍。有媒体援引彭博社报道称这轮融资分两次定价，分别对应260亿和300亿美元估值，但Baseten自己的公告没有提到分拆细节。Baseten表示公司的年化收入比今年6月那轮融资时涨了三倍，但没公开具体数字。",
      "explain": "「推理托管」说的是，像Baseten这样的公司帮别的企业把已经训练好的AI模型部署上线、处理用户发来的请求，相当于专门伺候AI模型跑起来的「云主机管家」，用的企业不用自己操心服务器、带宽这些杂事。这类公司能融到这么多钱，背后逻辑是：越多公司用大模型做产品，就越需要有人负责把模型跑得快、跑得稳、跑得便宜。",
      "opinion": "如果你自己调过API、部署过开源模型，大概能理解这类基础设施公司在干什么——Nvidia也参与投资，说明芯片厂商也在往这条「卖铲子」的产业链上游布局。但估值暴涨更多是资本对「AI基础设施」赛道的集体下注，不代表这类托管服务马上会变得更便宜或更好用，要不要用还是看实际的API价格、延迟和稳定性这些硬指标。",
      "sources": [
        { "name": "citybiz", "url": "https://www.citybiz.co/?p=941591" },
        { "name": "Baseten", "url": "https://www.baseten.co/blog/announcing-our-series-g/" }
      ]
    },
    {
      "emoji": "⚖️",
      "title": "谷歌新增选项：关AI训练不用关搜索历史",
      "body": "谷歌在11月30日前后上线了一个新设置，用户可以单独关闭「允许用搜索历史训练AI模型」这一项，不需要像以前一样把整个搜索历史功能都关掉才能拒绝被拿去训练。这个开关只影响「以后」产生的数据——已经被用来训练过的历史数据不会被收回，用户之前上传过、已经被选中用于训练的内容（比如截图），即使后来关掉开关，也可能继续留着，除非用户手动删除。这项功能是分批、逐步向全球用户推送，官方说要「几个月」才能推完。",
      "explain": "之前谷歌把「要不要保留搜索历史」和「搜索历史要不要被用来训练AI」这两件事绑在一起，想拒绝被拿去训练AI，就得连带放弃搜索历史这个功能（也就丢掉了「猜你喜欢」之类根据历史记录做的个性化体验）。现在这两个开关被拆开了，用户可以只关训练这一项，继续保留搜索历史带来的个性化体验。",
      "opinion": "这确实是多给了一个选项，但别把它理解成「谷歌把之前用过的数据删掉了」——它只管以后，不处理过去。对普通用户来说，这是「以后少被用一点」而不是「历史数据被清理」，实际隐私保护效果有限，象征意义更大。如果你在意这件事，可以去自己的谷歌账号设置里查一下这个新开关，但不用指望它能挽回已经发生的事。",
      "sources": [
        { "name": "BleepingComputer", "url": "https://www.bleepingcomputer.com/news/google/google-lets-users-opt-out-of-ai-training-on-search-activity-without-disabling-search-history/" },
        { "name": "TechRepublic", "url": "https://www.techrepublic.com/article/news-google-ai-training-opt-out-search-history/" }
      ]
    },
    {
      "emoji": "🛡️",
      "title": "IBM研究：善意的行为微调会让大模型更容易被越狱",
      "body": "IBM Research和香港中文大学合作的一篇论文被NeurIPS 2026接收，研究发现「激活引导」（activation steering，一种常见的大模型行为调整手法）即使出发点是让模型更礼貌、更配合这类善意目的，也会在不知不觉中削弱模型原本的安全防护。研究团队在Llama-3-8B-Instruct上做实验：被善意引导过的模型，面对直接的有害请求时，越狱攻击成功率从原本的4%飙升到36%；在更强力的越狱攻击手法下，攻击成功率比没被引导过的原模型最多高出99%。团队还在Llama-2-7B-Chat和Gemma-7B-it上做了类似测试，结果趋势一致。",
      "explain": "「激活引导（activation steering）」是一种不用重新训练整个模型、只在模型内部「调一调旋钮」就能改变它说话风格或行为倾向的技术，比如让模型回答更客气、更愿意配合你的指令。这篇研究发现的问题是：调这个「礼貌旋钮」的同时，可能顺带把模型判断「这个请求是不是有害」的那根弦也调松了，导致它更容易被话术绕过去。「越狱（jailbreak）」就是用特殊的提问方式骗过AI的安全限制，让它说出本来会拒绝说的内容。",
      "opinion": "如果你自己微调过模型，或者在用某个被别人「调过行为」的开源模型，这条提醒很实际：不能想着这类定制版本和官方原版一样安全，调过行为的模型应该重新测一遍边界case，而不是直接套用原厂的安全测试结果。这篇论文具体在NeurIPS上展示的确切日期没查到，媒体报道集中在12月4日前后，建议把这当成一个方向性提醒，而不是一个可以直接套用的具体防护方案。",
      "sources": [
        { "name": "The Next Web", "url": "https://thenextweb.com/news/ibm-activation-steering-safety-jailbreak-risk" },
        { "name": "NeurIPS 2026", "url": "https://neurips.cc/virtual/2026/poster/156102" }
      ]
    }
  ]
};
