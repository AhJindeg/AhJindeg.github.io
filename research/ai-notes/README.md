# AI 笔记重做：交付索引

日期：2026-12-18。工作分支：`feat/ai-notes-rework`。

模块展示名与 URL 已确认：**「AI 笔记」+ `/docs/ai-notes/`**。旧 `content/docs/ai-engineering/` 已删除（用户确认无人引用、不保留旧链接）；`lib/module-icons.tsx` 的模块图标映射已从 `ai-engineering` 改为 `ai-notes`。视觉沿用 Fumadocs 默认外观。

| 交付物 | 文件 |
| --- | --- |
| ① 概念清单与证据台账（含未入选概念及原因） | [evidence-ledger.md](./evidence-ledger.md) |
| ② 改写后的模块与首批概念页 | [content/docs/ai-notes/index.mdx](../../content/docs/ai-notes/index.mdx) 及其子目录 |
| ③ 原型实验的选项、原始观察和推荐结论 | [prototype-experiments.md](./prototype-experiments.md) |
| ④ 构建与独立审计结果 | [audit.md](./audit.md) |

新增内容：7 个概念页、4 个阶段入口、2 篇实践笔记、1 篇帖子学习、1 个已确认的软件条目（tiktoken）。开发 Skill 暂未有条目，因此没立空壳文章。

状态：独立审计发现的问题（含原型与初稿对 DeepSeek 上下文口径的误读）已修正并复核；详见 [audit.md](./audit.md)。用户已拍板后的最终生产构建退出码 0，静态生成 70/70 页，旧模块页面已不在产物中。
