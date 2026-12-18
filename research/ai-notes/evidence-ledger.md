# 概念清单与证据台账

日期：2026-12-18。适用范围：`content/docs/ai-notes/` 首批 7 个概念页。

## 1. 入选规则（先定规则，再读材料）

一个概念要进入首批概念页，必须同时满足：

1. **来源**：至少两条相互独立的权威来源，其中至少一条是一手来源（原始论文、官方规范、官方文档或官方仓库）。同一机构的多篇文档只算一个独立来源；厂商工程博客只作辅助，不计入门槛。
2. **重要性**：至少满足下面一类，并给出具体出处与后果：
   - 前置依赖：不掌握它就读不懂哪些权威材料的哪些段落；
   - 实践后果：它能解释哪类具体失败、成本或设计取舍，并对应至少一个使用场景/翻车后果；
   - 规范或跨厂商采用：被规范或多份相互独立的官方文档作为正式机制采用。
3. **可写**：能用一句话定义、给出最小例子或类比、划出常见误解/边界、逐条列出带定位的来源，并连到至少一个实践场景。

不单独用「高频」「必知」或小语料出现次数证明重要性。OpenAlex 引用数只记录在案作旁证，不设阈值，也不计入两条独立来源。

**来源等级（本台账的用法）**

- A：原始论文、官方规范、官方文档、官方仓库。可作主引用。
- B：厂商工程博客、作者经验帖。只作辅助或放进「帖子学习」。
- C：社区帖子、二手教程。不进入概念页证据链。

**独立来源计数口径**：按发布机构/作者团队计数，同一机构的多篇文档合并算 1 条。下方「独立来源数」指通过门槛的权威来源数量，不把辅助来源算进去。

## 2. 从原始材料反推出的候选总览

| 候选 | 首批状态 | 理由摘要 |
| --- | --- | --- |
| Token（词元） | **入选** | 上下文、计费、提示缓存的前置；微软、DeepSeek、OpenAI 文档均定义 |
| 上下文窗口 | **入选** | 解释截断、输出空间挤压与中间信息漏用；微软、DeepSeek、Liu et al. |
| 自注意力 | **入选** | Transformer 核心机制；解释长上下文成本随长度二次增长；原文 + Longformer |
| 提示缓存 | **入选** | 解释重复前缀的延迟/费用与失效条件；微软、DeepSeek、Prompt Cache 论文 |
| 工具调用 | **入选** | 模型只提议、应用才执行的边界；Agent 循环与 MCP 的前置 |
| Agent 循环 | **入选** | 解释根据反馈自我修正、反复调用、退出条件；OpenAI 指南、ReAct、微软 |
| MCP | **入选** | 明确规范 + 跨厂商官方文档采用；解释集成层、权限与上下文边界 |
| Toolformer | 未入选（本批） | 研究「模型自学何时调用哪个 API」的历史方法；不是今天使用工具调用的必需前置，也找不到它直接负责的当前失败场景。仅有单一论文，未过门槛；可作后续阅读 |
| RAG / Embedding / Chunking | 未入选（本批，延后） | 构建检索系统时重要；不在本轮根据目标起草的 coding agent 问题里，且本轮未核验一手来源，不能先写后补证据 |
| Context Engineering / 压缩 / 长期记忆 | 未入选（本批，观察） | 目前看到的强表述主要来自 Anthropic 工程博客（辅助来源）；需要补独立一手来源并界定是否独立概念，还是实践方法 |
| Subagent / orchestrator-workers | 未入选（本批，观察） | 有工程经验材料，但缺少独立权威定义与可核对的采用证据；等有具体问题再补 |
| Temperature / 采样参数 | 未入选（本批，观察） | 对理解随机性有价值；本轮只核到微软 Learn 一处，需要第二条独立来源后再评 |
| KV Cache | 未入选（本批，观察） | 是提示缓存与自注意力背后的机制，但在首批中作为提示缓存论文的背景出现，先不拆页 |
| Structured Outputs / 严格 schema | 未入选（本批，观察） | 在 DeepSeek strict mode 文档出现；尚未收集第二条独立权威来源与具体场景，不抢跑 |
| Reasoning / thinking mode / reasoning tokens | 未入选（本批，观察） | 与 coding agent 成本、行为相关，但本轮未精读一手来源，留作候选 |
| 旧文里的 Harness、回归门禁、Prompt 模式目录、灰度发布等 | 未入选 | 属于团队交付/治理或旧版框架，不是本轮「个人学模型与 Agent」的概念；旧文保留待用户决定去留 |

## 3. 典型使用问题草案（8–12 个，先由本轮起草，待用户确认/替换）

这些是根据用户目标与原始材料推导的典型问题，**不是用户提供的真实日志**。标「高」的优先需要用户确认是否真的遇到或关心；用户可直接替换。

| 编号 | 典型问题 / 翻车场景 | 指向概念 | 需确认 |
| --- | --- | --- | --- |
| Q1 | 估算 token 用量时，为什么不能按字数换算？不同模型切分为什么不同？ | Token（词元） | 中 |
| Q2 | 模型一次请求能处理多少 token？额度为什么各家写法不同？ | 上下文窗口 | 中 |
| Q3 | 聊久了 Agent 忘了验收标准，或长材料没超窗口却漏掉中间要点 | 上下文窗口 | **高** |
| Q4 | 为什么输入、历史、工具结果和输出会互相挤占预算？ | 上下文窗口 | 中 |
| Q5 | 想弄懂 Transformer 里一个位置怎样参考其他位置 | 自注意力 | 低 |
| Q6 | 同一长提示前缀反复发送，怎样减少重复计算的延迟和费用？ | 提示缓存 | 中 |
| Q7 | 模型给出工具名和参数后，到底是谁在执行？为什么不能全信参数？ | 工具调用 | **高** |
| Q8 | 为什么 Agent 会「调用工具→看结果→再决定」反复循环？为什么有时死循环？ | Agent 循环 | **高** |
| Q9 | Agent 说改了文件/跑了测试，实际为什么没发生？ | 工具调用 + Agent 循环 | **高** |
| Q10 | host / client / server 分别是什么？MCP 和工具调用什么关系？连上 server 它能看到什么？ | MCP | 中高（若近期接 MCP） |

建议优先让用户替换的高优先级问题：Q3（你的长上下文翻车经历）、Q7/Q9（模型说做了但实际没做）、Q8（Agent 反复试错）。Q10 要看是否真的打算使用 MCP。

## 4. 入选概念证据卡

### 4.1 Token（词元）

- 页面：[token.mdx](../../content/docs/ai-notes/01-input/token.mdx)
- 一句话定义：模型处理文本的基本单位；tokenizer 把文本切成 token 再映射为词表编号。
- 权威来源与定位：
  - Microsoft Learn, *Understand tokens*（2026-03-13 更新）：“Understand tokens”“Common tokenization methods”“How LLMs use tokens”“Token limits”。支持切分方式、BPE、逐 token 生成、token 数影响长度与成本。
  - Microsoft Learn, *LLM Fundamentals*（2026-08-25 更新）：“Tokens: the building blocks”。支持 token 示例、空格不一定对齐、定价/窗口/更长提示的后果。
  - DeepSeek API Docs, *Token & Token Usage*（2026-12-18 查看）：基本单位、计费单位、约 0.3/0.6 换算、随模型不同。另 *Models & Pricing* 列 `CONTEXT LENGTH` 等按 token 计。
  - OpenAI, *tiktoken README*（2026-12-18 查看）：OpenAI 官方仓库，正式来源；仅支持「这是供 OpenAI 模型使用的 BPE 分词器」及相关用法。
- 独立来源数：3（Microsoft、DeepSeek、OpenAI）。门槛：通过。
- 重要性证据：**前置依赖**。上下文窗口按 token 计量；提示长度、输出长度、计费都按 token。[MS LLM Fundamentals；DeepSeek Token docs] **实践后果**。同一句按词/按字符切分可差数倍，同一中文等文本在不同 tokenizer 下的数量可能不同，不能按字数定价。[MS Understand tokens；DeepSeek Token docs] **对应场景**：Q1、Q2、Q6。
- 争议/未决：各家换算比例只是量级，无统一公式；实际 usage 才是准绳。
- 决定：**入选**。

### 4.2 上下文窗口（Context Window）

- 页面：[context-window.mdx](../../content/docs/ai-notes/01-input/context-window.mdx)
- 一句话定义：一次请求中模型能处理的 token 上限；常见口径输入+输出共用，具体看提供方。
- 权威来源与定位：
  - Microsoft Learn, *Understand tokens*：“Token limits”。输入+输出合计上限，100 token 例子。
  - Microsoft Learn, *LLM Fundamentals*：“How inference works”。提示、历史、注入上下文、生成输出都必须放入固定窗口。
  - Microsoft Learn, *From LLMs to Agents*：开头说明原始 LLM 调用无状态。仅辅助解释「不是长期记忆」。
  - DeepSeek API Docs, *Models & Pricing*（2026-12-18 查看）：“Model Details”把 `CONTEXT LENGTH` 1M 与 `MAX OUTPUT` 384K 分列。同厂商 *Chat Completions API* 的 `max_tokens` 条明确：“The total length of input tokens and generated tokens is limited by the model's context length. The value must be between 1 and 384K (393216).” 因此 1M 是输入加输出合计的上下文上限，384K 是单次最大生成量，不是两种互斥口径。**审计更正**：初稿和原型把二者误读为与微软不同的合并口径，已按 API 参考改正。
  - Liu et al. (2023), *Lost in the Middle: How Language Models Use Long Contexts*, TACL，arXiv:2307.03172v3：摘要（p.1）、引言（p.1–2）、§2.3 与 Figure 5（p.5）、键值检索结果（p.6–7）。支持位置效应、U 形曲线、测试的模型与任务边界。
- 独立来源数：3（Microsoft、DeepSeek、Liu et al.）。门槛：通过。
- 重要性证据：**前置依赖 / 实践后果**。输入占得多、输出空间小 [MS Understand tokens]；多文档 QA 中把相关信息放在中间时多数测试位置表现下降 [Liu p.2, p.5]；键值检索也可见位置效应，但部分模型在全部测试长度上近乎满分 [p.6–7]。解释 Q3/Q4 的「忘了」「漏中间」「为什么输出被截短」以及为什么不能把窗口当长期记忆。
- 争议/未决：微软与 DeepSeek 的文档都采用「输入+输出合计受上下文长度限制」的口径；DeepSeek 价格页另列单次最大输出 384K，不能误当纯输入额度或另一份预算。Lost in the Middle 是 2023 年特定模型/任务的结果，部分键值检索模型未见明显位置效应，不能直接外推所有新模型；1M/384K 是日期快照。
- 决定：**入选**。

### 4.3 自注意力（Self-Attention）

- 页面：[self-attention.mdx](../../content/docs/ai-notes/02-compute/self-attention.mdx)
- 一句话定义：同一序列中不同位置相互加权取信息的基本机制；Query 与 Key 匹配，权重对 Value 加权求和。
- 权威来源与定位：
  - Vaswani et al. (2017), *Attention Is All You Need*, arXiv:1706.03762v7：摘要（p.1）；§3.1（p.3，编码器层含自注意力、前馈、残差、层归一化；`d_model=512`、`N=6`）；§3.2.1（p.4，缩放点积注意力与公式）；§3.2.2（pp.4–5，多头与 `h=8`）；§3.2.3（p.5，Q/K/V 来源与掩码）；§3.4–3.5（pp.5–6，嵌入与位置编码）；p.6（顺序操作与复杂度）；p.7（检查注意力分布作为可解释性的附带观察，非因果主张）。
  - Beltagy et al. (2020), *Longformer: The Long-Document Transformer*, arXiv:2004.05150v2：摘要（p.1，标准自注意力随序列长度二次增长；Longformer 线性增长）；§3（p.3，原始 Transformer 自注意力为 O(n²) 时间与显存复杂度；p.4，全连接自注意力显存二次增长）。
  - Microsoft Learn, *LLM Fundamentals*：“What is an LLM?”称典型架构是 Transformer（辅助）。
- 独立来源数：2（Vaswani et al.、Beltagy et al.），原始论文两条相互独立。门槛：通过。
- 重要性证据：**前置依赖 / 实践后果**。读 Transformer 架构与上下文窗口成本需要它 [Vaswani §3.1–3.2；Longformer 摘要]；解释长序列计算/显存压力为何按平方增长，以及为什么会有线性注意力变体 [Longformer 摘要、§3 pp.3–4]。**对应场景**：Q5；当 coding agent 把大文件或长对话塞进上下文时，标准自注意力的计算与显存压力随长度快速上升，工程上因此要筛选、分段上下文，或采用更省算力的注意力变体（由二次复杂度推导，具体系统的表现依实现而异）。
- 争议/未决：现代 LLM 的注意力实现有诸多变体，不能把原论文的全连接复杂度套到所有模型；Longformer 是其中一种线性变体，不等于所有长上下文模型都用它。
- 决定：**入选**。OpenAlex 2026-12-18 旁证：Attention 132,883 次，Longformer 8,057 次。

### 4.4 提示缓存（Prompt Caching）

- 页面：[prompt-caching.mdx](../../content/docs/ai-notes/02-compute/prompt-caching.mdx)
- 一句话定义：复用重复输入前缀的计算结果，降低处理该前缀的延迟与成本；不改变生成内容。
- 权威来源与定位：
  - Microsoft Learn, *Prompt caching with Azure OpenAI in Microsoft Foundry Models*（2026-11-06 更新）：“Prompt caching”（定义、对输出无影响）、“Getting started”（1,024 token 门槛、前 1,024 一个字符不同即 miss）、“Best practices”（稳定放前/动态放后/只追加）、“Prompt cache retention”（保留与清理）、“Frequently asked questions”（缓存写入收费）。
  - DeepSeek API Docs, *Context Caching*（2026-12-18 查看）：“Cache Persistence and Hit Rules”“Example 1/2”“Hard Disk Cache and Output Randomness”“Additional Notes”。前缀完整匹配、A+B → A+B+C 命中、A+C 不命中、best-effort、清掉时间、输出仍生成。
  - Gim et al. (2024), *Prompt Cache: Modular Attention Reuse for Low-Latency Inference*, MLSys 2024，arXiv:2311.04934v2：摘要（p.1，复用常见文本片段的注意力状态，降低首 token 延迟）。
- 独立来源数：3（Microsoft、DeepSeek、Gim et al.）。门槛：通过。
- 重要性证据：**实践后果**。解释多轮/Agent 重复发送稳定前缀时的延迟和成本，以及只在前缀匹配时生效的失效场景；直接对应 Q6；在多家官方文档中被作为计费/延迟特性定义。**规范/厂商采用**：微软与 DeepSeek 独立文档。
- 争议/未决：各厂商缓存实现、最小门槛、TTL、缓存写入收费不同；论文的模块化注意力复用与商业前缀缓存不是同一实现，页面只把论文作为「用 schema 定义可复用片段、复用注意力状态以降首 token 延迟」的原始研究证据，不用它支撑“前缀”“计费”或“商业服务”的论断。
- 决定：**入选**。OpenAlex 2026-12-18 旁证：481 次。

### 4.5 工具调用（Tool Calling / Function Calling）

- 页面：[tool-calling.mdx](../../content/docs/ai-notes/03-act/tool-calling.mdx)
- 一句话定义：模型按 schema 生成工具名与参数，模型只提议；外部程序/框架/运行时执行并把结果回传。
- 权威来源与定位：
  - Microsoft Learn, *How to use function calling with Microsoft Foundry Models*（2026-08-25 更新）：开头三步流程、模型生成 JSON 参数、应用执行并回传；“Prompt engineering with functions”（定义注入 system message、占 token）；Important（JSON 可能无效）；“Using function calling responsibly”（校验、最小权限、用户确认）。
  - DeepSeek API Docs, *Tool Calls*（2026-12-18 查看）：“Non-thinking Mode”执行流程 1–4 步与 Note：「模型本身不执行具体函数」。
  - Microsoft Learn, *LLM Fundamentals*：“What LLMs struggle with”“How LLMs learn to use tools”“Why this matters”。模型只生成结构化 token 请求、应用执行并回传、工具描述占上下文、模型会出错。
  - Microsoft Learn, *Tools Overview*（2026-10-22 更新）：开头 Warning（工具调用与参数由模型生成，副作用前校验授权，高风险审批与最小权限）；“Tool Types”与提供方说明（Hosted MCP Tools 等托管工具由提供方运行时执行）。
  - OpenAI (2025), *A Practical Guide to Building Agents*：p.4、p.9（工具取上下文、采取动作、作为工具编排）。
- 独立来源数：3（Microsoft、DeepSeek、OpenAI）。门槛：通过。
- 重要性证据：**前置依赖 / 实践后果**。没有它，LLM 只生成文本不能行动 [MS LLM Fundamentals]；解释「模型说做了但程序没执行」「工具参数错误/JSON 不合法导致副作用」「工具定义挤占上下文」；是 Agent 循环和 MCP 的前置；对应 Q7、Q9。
- 争议/未决：不同 API 字段名与格式不同（tools、tool_calls、Responses API 等），页面不写死具体参数；MCP 与 function calling 的边界另页处理。
- 决定：**入选**。

### 4.6 Agent 循环（Agent Loop）

- 页面：[agent-loop.mdx](../../content/docs/ai-notes/03-act/agent-loop.mdx)
- 一句话定义：模型根据目标与当前上下文决定下一步（通常调用工具），环境返回结果/错误，模型再调整，重复直到停止条件或交还给人。
- 权威来源与定位：
  - OpenAI (2025), *A Practical Guide to Building Agents*：p.4（Agent 定义、工具、自行管理流程、判断完成、纠错/停止）；p.13–15（单 Agent 循环、退出条件：最终输出、工具调用、结构化输出、错误、最大轮数）；p.24–25（护栏）；p.26、p.31（需要时升级到人；高风险动作人工监督，必要时交还控制）。
  - Yao et al. (2023), *ReAct: Synergizing Reasoning and Acting in Language Models*, ICLR 2023，arXiv:2210.03629v3：摘要（p.1）；引言（p.2）；第 2 节（p.3，推理轨迹、动作、观察交替）。
  - Microsoft Learn, *From LLMs to Agents*（2026-08-25 更新）：开头（Agent 在原始 LLM 调用外包裹结构：指令、工具、会话、中间件与运行时循环）；“What an agent adds”（表列 Instructions、Tools、Session、Middleware、LLM Provider）；“Your first agent: instructions only”（仅含指令也叫最简单的 agent）。
  - Microsoft Learn, *LLM Fundamentals*：“What LLMs struggle with”（LLM 不能自行行动，要外部代码执行 tools）。辅助。
  - Anthropic, *Building Effective Agents*（工程博客，2024-12-19 发表，2026-10-09 修改；页面注明工具生态自 2024 年 12 月以来已变化；B 级辅助，不计入）：“What are agents?”（工作流 vs Agent）、“Agents”（ground truth、停止条件、成本与错误累积、护栏）、“Summary”（从简、透明）。
- 独立来源数：3（OpenAI、Yao et al.、Microsoft）。门槛：通过。
- 重要性证据：**实践后果 / 前置依赖**。解释 Agent 为什么能根据报错修正 [ReAct p.1–3]；退出条件与最大轮数限制无限重试 [OpenAI p.14–15]；护栏与人工监督约束高风险动作 [OpenAI p.24–26、p.31]。**辅助经验**：更高费用与错误累积风险出自 Anthropic 工程博客（B 级，不计入门槛）。“反复试同一招直到超轮次”是由 ReAct 记录的重复生成先前 thought/action 的错误模式（p.6）与 OpenAI 的退出条件推导出的实践解释，不是论文原句。**对应场景**：Q8、Q9，并与 Q3 上下文增长相关。
- 争议/未决：Agent 定义不统一 [Anthropic 明说]；ReAct 2022 年首次公开、2023 年在 ICLR 发表，不是现代 Agent 的固定接口；Anthropic 的观察是工程经验，且页面声明工具生态已变化，未计入来源门槛。
- 决定：**入选**。OpenAlex 2026-12-18 旁证：ReAct 15,896 次。

### 4.7 MCP（Model Context Protocol）

- 页面：[mcp.mdx](../../content/docs/ai-notes/04-connect/mcp.mdx)
- 一句话定义：基于 JSON-RPC 的开放协议，host 通过 client 与 server 相连，把外部工具、资源和提示以标准原语暴露给 AI 应用。
- 权威来源与定位（规范固定到提交 `22b2c1a040990fbc07743a758002a72a278d3c33`，主分支 2026-12-18）：
  - MCP Specification 2026-07-28，*Specification* `index.mdx`：L7–12（开放协议）、L29–46（JSON-RPC、host/client/server、LSP 类比）、L58–66（resources/prompts/tools）、L100–119（安全与同意）。
  - 同规范 *Architecture*：L7–12（host-client-server、无状态、JSON-RPC）、L49–83（职责）、L102–108（server 不应读完整对话）、L117–130（能力协商）。
  - 同规范 *Server/Tools*：L7–10（tools + schema）、L23–41（model-controlled、human-in-the-loop）、L71–74（工具稳定顺序利于客户端和 prompt cache）、L135–145（`tools/call` 请求与结果）、L289–312（Tool 字段：`name`、`inputSchema` 必填，`description` 等可选；客户端必须把工具注解视为不可信，除非来自可信 server）。
  - OpenAI Agents SDK, *Model context protocol (MCP)*（2026-12-18 查看）：开头定义、安全提示、多种传输方式、审批流程。
  - Microsoft Learn, *Model Context Protocol (MCP) on Windows overview*（2026-06-04 更新）：开头定义与标准化。另 *Agent Framework Tools Overview*（2026-10-22 更新）：Tool Types 把 MCP 工具列为工具；本地 MCP 工具从提供方视角看是 function tools。
- 独立来源数：3（MCP 规范、OpenAI Agents SDK、Microsoft Learn）。门槛：通过。
- 重要性证据：**规范 / 跨厂商采用**。开放规范定义且被微软、OpenAI 官方文档作为正式集成方式；解释如何用同一 server 接入不同 AI 应用、host/client/server 的权限与上下文边界 [规范 index L29–46、Architecture L102–108、Tools L23–41；OpenAI Agents docs；MS Learn]。**对应场景**：Q10，以及 Q7 中「谁执行工具」的安全延伸。
- 争议/未决：协议带版本演进快；2026-07-28 规范将请求定义为无状态、每个请求自带协议版本与客户端能力，并把 sampling 与 roots 标记为弃用；旧教程可能过时。本页只依赖固定提交的条款，动态 URL 已现场核对。
- 决定：**入选**。

## 5. 引用数据旁证（OpenAlex，2026-12-18 查询）

| 论文 | 年份（OpenAlex） | cited_by_count |
| --- | ---: | ---: |
| Attention Is All You Need | 2017 | 132,883 |
| Lost in the Middle | 2024 | 7,679 |
| ReAct | 2023 | 15,896 |
| Toolformer | 2023 | 8,872 |
| Longformer | 2020 | 8,057 |
| Prompt Cache | 2023 | 481 |

说人话：引用数只说明这些论文被很多后续工作引用；它不能证明概念对**你**必要，也不能替代上面逐条的前置/后果证据。Toolformer 引用数不低却未入选，正是为了不用引用数替代论证。

## 6. 重要性的反例与保留

- 没有用「OpenAI 也在用」「Anthropic 说」当作跨厂商采用的唯一证据；MCP 的采用来自规范与两家独立官方文档。
- 没有把「窗口越大越容易忘」写成所有模型的普遍定律；Lost in the Middle 只限其测试的模型与任务。
- 没有把 Prompt Cache 论文的 8×–60× 加速写成所有服务的承诺；那是特定 prototype 与硬件的结果，页面不引用该数字。
- 没有给 Toolformer 硬找场景；它留在未入选清单，可放进后续阅读。
