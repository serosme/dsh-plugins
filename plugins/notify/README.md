# notify

回合结束时弹一个 Windows 通知。

| 项 | 值 |
| --- | --- |
| 行 id | `notify` |
| 模块 | `dsh-plugins/notify`（`notify.js`） |
| 开关 | Plugins 页 → `dsh-plugins` → `notify`；关掉只是不弹通知，其它组件照旧 |

## 行为

- 监听 `agent/status` 变成 `idle`；
- 跳过子代理（`origin === 'subagent'`）；
- 跳过被中断的回合（`turn/end` 的 reason 是 `aborted`）；
- 只在 Windows 生效：用 `powershell.exe` 调 WinRT 弹 Toast，文案固定 `Done.`，应用名 `DeepSeek Harness`；
- 后台进程隐藏窗口、失败静默，不影响会话本身。
