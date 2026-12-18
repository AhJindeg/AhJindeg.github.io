# 构建、链接与独立审计结果

日期：2026-12-18。工作目录：`C:\11-Codebase\AhJindeg.github.io`。环境：Node `v20.20.2`、pnpm `10.20.0`（构建前已按全局规则确认）。分支：`feat/ai-notes-rework`。

## 1. 独立审计怎么做的

- 三名未参与写作的独立 subagent：`audit-a1`（Token、上下文窗口）、`audit-a2`（自注意力、提示缓存）、`audit-sources-b`（工具调用、Agent 循环、MCP）。只读，不修改文件。
- 他们重新打开原始来源核对，不只看本仓库摘要：Microsoft Learn、DeepSeek API 文档、arXiv PDF（用 `pypdf` 按页码抽查）、OpenAI PDF、Anthropic 文章、GitHub 固定提交的 MCP 规范、OpenAI Agents SDK 文档等；同时检查来源定位、过度外推、门槛计数与链接。
- 审计发现的问题全部先修正页面/台账，再做构建与复核。下面保留问题与处理，不把失败的原型文本藏起来。

## 2. 审计发现与处理

### 2.1 `audit-a1`：Token 与上下文窗口

| 级别 | 发现 | 处理 |
| --- | --- | --- |
| **Critical** | 初稿把 DeepSeek 的 1M/384K 误读为与微软不同的合并口径。DeepSeek *Chat Completions API* 的 `max_tokens` 明确：输入与生成 token 的总长度受模型上下文长度限制，`max_tokens` 范围 1–384K。即 1M 是输入+输出合计上限，384K 是单次最大生成量 | 改上下文窗口页的“最小例子”、定义、误解与来源，新增 DeepSeek Chat Completions API 来源；改台账 4.2；实验报告新增“实验后审计更正”，说明原型文本有误、Q4 不计入有效理解证据 |
| Minor | 微软示例把空格并入**后一个** token（如 `" is"`），原句写成“粘在前面” | 改为“空格可能并入后一个 token（如 `\" is\"`）” |
| Minor | “tiktoken 不能拿去算别家的 token”过于绝对，README 只说供 OpenAI 模型使用，且可扩展 | 改为“内置编码对应 OpenAI 模型，不能把 OpenAI 的编码结果直接当作别家模型的 token 数” |
| Minor | “中文/代码”的密度与“编号”差异的引用不精确，微软两页无中文/代码密度，DeepSeek 未提代码 | 改为“中文等文本”，删除“代码”密度断言；“编号不同”改引 Microsoft Learn 两页 |
| Minor | 工具定义/工具结果的“How inference works”定位不足 | 来源定位补 “How LLMs learn to use tools”与“Why this matters”，并明确工具定义占 token、工具结果作为会话消息进入请求 |
| Minor | 位置效应写成无条件“明显下降” | 改为“往往”“在不少测试里显著下降”，并补充键值检索中 Claude-1.3 等模型近乎满分的例外（p.6–7）；台账同步 |
| Minor | OpenAI tiktoken README 在台账标“辅助/工具来源”却计入独立来源数 3 | 按用户定义“官方仓库是一手来源”将其改标为正式 A 级来源，计数口径一致；门槛本来就由 Microsoft + DeepSeek 满足 |

### 2.2 `audit-a2`：自注意力与提示缓存

| 级别 | 发现 | 处理 |
| --- | --- | --- |
| **Major** | “真实模型的维度、头数和权重都由训练得到”：维度与头数是架构超参数，权重才由训练得到 | 改为“维度和头数由架构超参数设定（`d_model=512`、`N=6`、`h=8`），投影权重由训练得到”，并补来源定位 |
| Minor | 微软“保留策略”定位错放在 FAQ；应为 “Prompt cache retention” | 页面与台账来源定位改为“Prompt cache retention（保留与清理）+ FAQ（缓存写入收费）” |
| Minor | Prompt Cache 论文被用来支撑它没有提出的“前缀”“成本”“商业服务” | 定义与商业前缀缓存只引微软 + DeepSeek；论文单独一段，限定为“用 schema 定义可复用片段、复用注意力状态降低首 token 延迟”；台账明确不用它支撑前缀/计费/商业服务 |
| Minor | §3.2.2 起始页写成 p.5；实际 pp.4–5；嵌入/位置编码无定位 | 来源定位改 §3.2.2 pp.4–5，补 §3.4–3.5 pp.5–6 |
| Minor | “注意力的计算与费用”无来源；台账把“显存”归到 Longformer 摘要 | 正文改为“计算量与显存压力”；台账补 Longformer §3（p.3 的 O(n²) time and memory；p.4 显存二次增长） |
| Minor | “原论文没有把它当作因果解释”缺定位，且原论文 p.7 把检查注意力分布当作可解释性的附带观察 | 补 p.7 定位，改写为“作为可解释性附带观察，并未主张因果解释；权重高不足以证明因果” |
| Minor | 解码器说成“多一层带掩码的自注意力+编码器-解码器注意力”，实际是把自注意力子层改为带掩码并额外插入第三子层 | 改写为“自注意力子层带掩码，并额外插入编码器-解码器注意力” |
| Minor | 自注意力重要性场景偏弱（Q5 是学习型问题） | 台账补具体场景：coding agent 把大文件/长对话塞进上下文时，标准自注意力的计算与显存压力随长度快速上升，工程上要筛选/分段或使用更省算力的变体（由二次复杂度推导，具体依实现） |

### 2.3 `audit-sources-b`：工具调用、Agent 循环、MCP

| 级别 | 发现 | 处理 |
| --- | --- | --- |
| **Major** | 把微软对 Agent 的描述说成“五者齐备才叫 Agent”；微软也把只有指令的版本称为最简单 agent，表中是 Instructions/Tools/Session/Middleware/LLM Provider | 改为“微软把 Agent 描述为在原始 LLM 调用外包一层结构：指令、工具、会话、中间件与运行时循环；该页也把只有指令的版本称为最简单的 agent”，来源定位同步 |
| **Major** | 说 MCP 只标准化“第 1、2、4 步”，漏了自己已写的第 3 步 `tools/call` | 改为“标准化连接、工具发现与描述、调用（`tools/call`）和结果回传；模型生成调用请求仍由工具调用机制承担” |
| Minor | 工具定义里写了 DeepSeek 示例没有的“返回值说明”；示例只是回填 24℃ | 工具定义改为“名字、参数与工具描述”；第 3 步改为“应用程序执行 `get_weather`（示例直接回填 24℃；真实接入再调用天气 API）” |
| Minor | “托管运行时”没有被所引来源覆盖 | 定义与误解处补引 Tools Overview；来源 [4] 补 Hosted MCP Tools 等由提供方运行时执行 |
| Minor | “需要人工确认”不在 OpenAI p.13–15 的退出条件里 | 改写为 p.14 的常见退出条件 + p.26/p.31 的人工监督/交还控制，来源定位补页码 |
| Minor | ReAct 正文写 2022，来源写 2023 | 统一为“2022 年首次公开、2023 年在 ICLR 发表”，来源定位补 arXiv v1/v3 说明 |
| Minor | “现代 Agent 可能用原生工具调用格式、也不一定展示内部推理”缺来源 | 删除无来源的猜测；改为“本页只把 ReAct 当作一种提示式研究范式，不要求复刻文本格式；工具调用格式本来各家不同（JSON、XML 标签、特殊 token）”并引 Microsoft LLM Fundamentals |
| Minor | MCP “每个工具都有名字、描述和输入 schema”过强 | 改为“`name` 与 `inputSchema` 必填，`description`、`title`、注解等可选”，补 Tools L289–312 |
| Minor | MCP 安全句把“客户端必须把工具注解视为不可信”写成“应用应提醒用户” | 改为客户端必须视注解不可信（除非来自可信 server）；行为描述同样应视为不可信 |
| Minor | 台账引用了 Anthropic 不存在的 “Workflows vs agents” 分节；“成本/错误累积”误归到 OpenAI p.24–25 等 | 来源节名改为 “What are agents?” 与 “Agents”；成本/错误累积标为 Anthropic B 级辅助经验，不再计入权威来源；补 p.26、p.31；重要性证据改引 ReAct p.1–3、OpenAI p.14–15、p.24–26、p.31，“反复试同一招”标明由 ReAct p.6 与 OpenAI 退出条件推导 |
| Minor | Anthropic 来源未标时效声明 | 来源标注 2024-12-19 发表、2026-10-09 修改，并注明页面提示工具生态已变化 |

## 3. 修正后的入选门槛复核

| 概念页 | 通过门槛的独立权威来源（不计辅助） | 重要性证据 | 结论 |
| --- | --- | --- | --- |
| Token（词元） | 3：Microsoft Learn、DeepSeek 官方文档、OpenAI 官方仓库 tiktoken | 前置依赖 + 具体后果（计费、窗口、切分差异） | 通过 |
| 上下文窗口 | 3：Microsoft Learn、DeepSeek 官方文档（含 Chat Completions API）、Liu et al. 原始论文 | 前置依赖 + 具体失败/成本（输出空间、位置效应；带边界与例外） | 通过 |
| 自注意力 | 2：Vaswani et al.、Beltagy et al. 原始论文（Microsoft Learn 辅助） | 前置依赖 + 设计取舍（二次复杂度、显存/算力压力） | 通过 |
| 提示缓存 | 3：Microsoft Learn、DeepSeek 官方文档、Gim et al. 原始论文 | 实践后果（重复前缀的延迟与费用、失效条件）+ 多厂商文档采用 | 通过 |
| 工具调用 | 3：Microsoft Learn、DeepSeek 官方文档、OpenAI 官方指南 | 前置依赖 + 安全/失败后果（谁执行、参数错误、占上下文） | 通过 |
| Agent 循环 | 3：OpenAI 官方指南、Yao et al. 原始论文、Microsoft Learn（Anthropic 为 B 级辅助） | 实践后果（根据反馈修正、退出条件/轮数、护栏与人工监督） | 通过 |
| MCP | 3：MCP 官方规范、OpenAI Agents SDK 官方文档、Microsoft Learn | 规范 + 跨厂商采用 + 权限/上下文边界 | 通过 |

未入选的 Toolformer 等保留在台账第 2 节，未写成概念页；没有用引用数替代论证。

## 4. 机器检查（用户拍板后的最终构建）

**类型检查**：`pnpm types:check`（`fumadocs-mdx && tsc --noEmit`）退出码 0。

**生产构建**：`pnpm build` 退出码 0。站点静态生成 **70/70** 页；`/docs/ai-notes` 在路由表中，旧 `ai-engineering` 路由不再生成。

> 构建依赖网络加载 `next/font` 的 Google Fonts（`Inter`）。本轮多次尝试中，首次尝试偶尔因 `fetch failed`（ECONNRESET / 无法连接 fonts.googleapis.com）失败，重试后退出码 0；最终成功日志里有 1 条 `Failed to load dynamic font for 上下文窗口… fetch failed` 的 OG 动态字体警告，以及既有的 `metadataBase` 警告。这些是现有布局/OG 图片生成对外部网络的依赖，不影响 HTML 页面的生成；同样导致完整离线构建不可靠。

**页面与侧栏收录**：

- `content/docs/ai-notes/` 下 19 个 MDX 页面全部生成到 `out/docs/ai-notes/.../index.html`；根入口、4 个阶段入口、7 个概念、2 篇实践、1 篇 reading、1 个 toolbox 软件条目都在。
- 首页导出 HTML 与 docs 首页都能找到「AI 笔记」，不再出现「暂定名」「AI Engineering」或 `ai-engineering`；`out/llms-full.txt` 含新页面内容且不含旧模块路径。
- 7 个概念页 HTML 都渲染出「一句话定义 / 为什么重要 / 最小例子 / 常见误解与边界 / 来源与定位」相关区块，并至少有一个 `/docs/ai-notes/practice/` 链接。

**内部链接**：新内容 19 个 MDX 中 50 处内部链接去重为 18 个 URL，目标 HTML 全部存在；无缺失、无孤页。

**外部引用链接**：新内容中 24 个去重 external URL，按域名分：Microsoft Learn 7、DeepSeek 5、arXiv 5、GitHub 4、OpenAI CDN PDF 1、OpenAI Agents SDK 1、Anthropic 1。核验结果：

- 24 个中 23 个返回 HTTP 200（Microsoft Learn、DeepSeek（含新增的 Chat Completions API）、arXiv、OpenAI CDN PDF、OpenAI Agents SDK、Anthropic、tiktoken GitHub、其余 3 个 MCP 固定提交 GitHub 链接）。
- MCP 规范 `index.mdx` 的固定提交 GitHub blob URL 曾在首次核验返回 200，随后反复请求偶发连接超时（curl 000 / ECONNRESET）；同一提交的文件内容已通过 GitHub API 成功读出，独立审计者在 16:07–16:20 的请求中也全部 200。判断为网络偶发，不是 404；若你在不同网络打不开，可改用规范同版本的 index 或 GitHub API 内容。
- 引用台账还核验了 OpenAlex 数值：Attention 132,883、Lost in the Middle 7,679、ReAct 15,896、Toolformer 8,872、Longformer 8,057、Prompt Cache 481（均为 2026-12-18 Query 结果）。

**改动边界（用户拍板后）**：展示名改为「AI 笔记」；删除 `content/docs/ai-engineering/` 下 15 个文件（旧链接不保留）；`lib/module-icons.tsx` 的 `ai-engineering` 映射改为 `ai-notes`；同步更新研究交付物。视觉样式未改。用户拍板后的修改已包含在本次提交中。

## 5. 仍然存在的风险与未验证项

- **未做真实浏览器视觉走查**：页面生成与 HTML 结构已检查，但没有截图或人工在桌面/移动端的视觉检查；用户已确认展示名、URL 与沿用 Fumadocs 默认外观，本次未改视觉样式。
- **原型实验是小样本**：4 名读者做信息架构首猜、6 名读模板（其中 Q4 因原型事实错误无效）；读者是 subagent 不是真人，不能保证真实使用效果，也没有测搜索框、移动端或长期记忆。
- **时效性**：模型上下文、价格、缓存规则与 MCP 规范都会更新；页面已标查看日期/版本并固定关键规范 URL，但未来需复核。`MCP` 的 `index.mdx` 链接网络偶发超时见上。
- **构建不是完全离线可复现**：字体依赖外网，见上；这属于既有工程配置，未在本次范围内改。
