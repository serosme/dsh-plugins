# `default` 预设

官方 `standard` 预设的 fork。

- 上游：`@deepseek-ai/dsh-web-app` 的 `presets/standard.patch.yml`
- 基线：DSH `0.3.0-alpha.1`，上游原文冻结在 `upstream/standard-0.3.0-alpha.1.patch.yml`，用作 diff 基准

`config` 元信息（`id`、`name`、`description`、`order`）不算差异。

## 目录

「决定」列是台账：非「跟随」即本地改动；本地新增的包加一行，决定写「新增」，预设行填本地行 id。

| # | 包 | 预设行 | 说明 | 决定 |
| --- | --- | --- | --- | --- |
| 1 | `@deepseek-ai/dsh-persona` | `persona` | 系统提示的人设段，可用 `{{model}}` 占位 | 跟随 |
| 2 | `@deepseek-ai/dsh-agent-instructions` | `agent-instructions` | 把 `AGENTS.md` 读进系统提示，超上限截断 | 跟随 |
| 3 | `@deepseek-ai/dsh-time-context` | `time-context` | 每轮注入当前时间与时区，让模型知道「现在」 | 跟随 |
| 4 | `@deepseek-ai/dsh-tool-bash` | `tool-bash` | 一次性 bash 执行器；Windows 上被平台条件关掉 | 跟随 |
| 5 | `@deepseek-ai/dsh-tool-pwsh` | `tool-pwsh` | 一次性 PowerShell 执行器，Windows 上的 shell | 跟随 |
| 6 | `@deepseek-ai/dsh-tool-fs` | `tool-fs` | 文件主力：读（带行号/区间）、看图、整文件写、字面量替换、多文件补丁 | 跟随 |
| 7 | `@deepseek-ai/dsh-tool-fs-search` | `tool-fs-search` | 检索：按 glob 找文件、按正则搜内容，自带 ripgrep | 跟随 |
| 8 | `@deepseek-ai/dsh-tool-jobs` | `tool-jobs` | 后台任务控制：列出、读输出、取消，管所有后台产物 | 跟随 |
| 9 | `@deepseek-ai/dsh-tool-schedule` | `tool-schedule` | 定时任务：按递归规则把提示词投递到指定会话 | 移除 |
| 10 | `@deepseek-ai/dsh-skill-filesystem` | `skill-filesystem` | 技能来源：扫描项目/用户技能目录，上游另挂了自带目录（`dsh-doc` 由此而来） | 跟随 |
| 11 | `@deepseek-ai/dsh-tool-skill` | `tool-skill` | 按名加载技能全文；本预设用 `excludedSkills` 屏蔽 6 个非用户技能 | 改配置 |
| 12 | `@deepseek-ai/dsh-command-goal` | `command-goal` | 给用户的 `/goal` 命令，开/停目标循环 | 移除 |
| 13 | `@deepseek-ai/dsh-tool-goal` | `tool-goal` | 长目标：跨自动续轮把一件事做完 | 移除 |
| 14 | `@deepseek-ai/dsh-plan-mode` | `planning` | plan 模式：先出计划交用户审，批准后才动手 | 移除 |
| 15 | `@deepseek-ai/dsh-compaction-basic` | `compaction` | 上下文超限时自动摘要，让长会话能继续 | 跟随 |
| 16 | `@deepseek-ai/dsh-command-compact` | `compaction` | 给用户的 `/compact` 命令，手动触发一次压缩 | 移除 |
| 17 | `@deepseek-ai/dsh-compaction-tool-result-pruner` | `compaction` | 把超长工具结果截成头尾，控制上下文占用 | 跟随 |
| 18 | `@deepseek-ai/dsh-tool-subagent-control` | `delegation` | 子代理树管理：发现、发消息、等输入 | 跟随 |
| 19 | `@deepseek-ai/dsh-tool-subagent` | `delegation` | 委派本身：起独立上下文或继承上下文的子代理 | 跟随 |
| 20 | `@deepseek-ai/dsh-workflow-ptc` | `delegation` | workflow 引擎服务，`workflow` 工具的运行基础 | 移除 |
| 21 | `@deepseek-ai/dsh-tool-workflow` | `delegation` | 一个调用里用 JS 脚本批量扇出子代理 | 移除 |
| 22 | `@deepseek-ai/dsh-tool-ask-user` | `tool-ask-user` | 阻塞式提问，拿到用户的选择或补充信息 | 跟随 |
| 23 | `@deepseek-ai/dsh-tool-todo` | `tool-todo` | 会话内任务清单，UI 显示进度 | 移除 |
| 24 | `@deepseek-ai/dsh-tool-web` | `tool-web` | 联网搜索与网页抓取 | 跟随 |
| 25 | `@deepseek-ai/dsh-tool-cordis` | `tool-cordis` | 只读运行时自省（服务/方法/schema），写插件时用 | 移除 |
| 26 | `@deepseek-ai/dsh-tool-present` | `present` | 把已有文件声明为交付物，宿主展示文件卡 | 跟随 |
| 27 | `@deepseek-ai/dsh-tool-document` | `tool-document` | Office 文档转换/公式重算/渲染成图；加载 `office` 技能后才出现 | 移除 |
| 28 | `@deepseek-ai/dsh-plugin-manager` | `tool-plugin-manager` | 管理当前 profile 的 bundle 与行：安装、开关、卸载 | 移除 |
| 29 | `@deepseek-ai/dsh-plugin-market` | `tool-plugin-market` | 浏览插件市场索引（上游默认关闭） | 移除 |
