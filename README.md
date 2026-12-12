# dsh-plugins

个人 DSH bundle：几个独立功能打成一个合集，每个功能在 Plugins 页各有一个开关。

| 组件 | 说明 | 文档 |
| --- | --- | --- |
| `notify` | 回合结束弹 Windows 通知 | [plugins/notify](plugins/notify/README.md) |
| `default` 预设 | 官方 `standard` 的精简 fork | [presets/default](presets/default/README.md) |

## 安装

本节写给 DSH。

`target` 是本仓库的**本地绝对路径**（`package.json` 所在目录）。这是本地安装，走 `link:`，不经过
npm 或 GitHub；换成 Git 地址或 tarball 是同一条命令的另一种 `target`，本仓库按本地路径使用。

```text
plugin_manager install_bundle target="<repo 绝对路径>"
```

前提：当前会话的预设带 `plugin_manager`。

## 更新

仓库是 `link:` 安装：DSH 只在安装时读一次 patch，改完组件后要让 profile 重新组合一次。对这个
bundle 的任意一行再「启用」一次即可，整份 patch 会重新从磁盘读进来——该行本来就是启用状态也有
效，返回 `changed: false` 但照样重挂：

```text
plugin_manager set_plugin target="include:notify" enabled=true
```

已经在跑的会话保持原组合，新会话才用新的。

以下情况退回完整重装：

- 组件行增删或改名；
- patch 解析失败，或重挂时报错；
- 手上没有一个可用的行 id。

```text
plugin_manager remove_bundle  target="dsh-plugins"
plugin_manager install_bundle target="<repo 绝对路径>"
```

每次改完顺手把 `package.json` 的 `version` 升一版，作为仓库的版本记录。`link:` 安装不记录已装版本，
升版本不影响重载，也不影响安装时的判断。
