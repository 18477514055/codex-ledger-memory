# codex-ledger-memory（Codex CLI 项目台账记忆插件）

面向 **OpenAI Codex CLI** 的零依赖、自包含项目级统一记忆与台账插件，100% 兼容跨平台 V4 中立协议（`.ledger-memory.json` + `ledger-fp-*`）与 DSH V3/V2 协议（`.dsh-ledger.json` + `dsh-fp-*`）。

## 核心能力
- **标准 Stdio MCP 服务**：提供完整 23+ 项目台账与记忆工具，优先桥接本机按需 Daemon，离线毫秒级降级内置核心。
- **7 大生命周期 Hooks**：覆盖 `SessionStart` / `UserPromptSubmit` / `PreToolUse`（`PRINCIPLES.md` exit code 2 物理阻断）/ `PostToolUse` / `PreCompact` / `PostCompact` / `Stop`。
- **安全幂等安装器**：自动备份原 `~/.codex/config.toml` 与 `hooks.json`，并部署 `~/.codex/skills/ledger-memory/SKILL.md`。
- **按平台独立配置**：独立读取 `~/.ledger-memory/settings/codex.json`，不与其他平台串改。

## 安装与更新

```bash
# 国内高速镜像（推荐）
npm install -g codex-ledger-memory --registry=https://registry.npmmirror.com
codex-ledger-memory

# 或 npm 官方源
npm install -g codex-ledger-memory
codex-ledger-memory
```

## 桌面控制台与同系列生态
- **「记忆枢纽（Ledger Core）」独立桌面控制台**：[GitHub Releases](https://github.com/18477514055/ledger-memory/releases)（通过可视化面板管理 Codex 独立设置、浏览项目台账与工具流水）
- **跨平台主仓库**：[github.com/18477514055/ledger-memory](https://github.com/18477514055/ledger-memory)

## License
MIT
