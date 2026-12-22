# Mihomo / Clash AI、开发与流媒体分流规则库

适用于 **Mihomo (Clash Meta)** 内核客户端的模块化分流规则集、YAML 覆写模板与全局 JS 扩展脚本。已同步验证适配最新正式版：**FlClash v0.9.6**（官方仓库已迁移至 `concord-net/FlClash`）、**Clash Verge Rev v2.6.0**、**Clash Party v2.0.6**、**Bettbox v1.20.5** 与 **Clash Mi v1.0.34**。

> 最近更新：`2026-12-22`

## 目录结构

```text
mihomo-ai-rules/
├── mihomo-ai-ruleset.yaml       # 完整 Mihomo YAML 覆写模板（含 AI / Dev / 流媒体与分地区测速组）
├── rules/
│   ├── ai-platforms.yaml        # AI 平台规则集（ChatGPT / Claude / Gemini / NotebookLM / Grok / Cursor / Windsurf / Copilot）
│   ├── dev-tools.yaml           # 开发者工具链规则集（GitHub / Docker Hub / GHCR / npm / PyPI / HuggingFace）
│   ├── streaming-media.yaml     # 国际 4K 流媒体规则集（Netflix / Disney+ / YouTube / TikTok / Spotify）
│   └── adblock-lite.yaml        # 轻量级无误杀广告与追踪拦截规则集
├── scripts/
│   └── clash-verge-override.js  # Clash Verge Rev / Clash Party 全局 JS 扩展脚本（零侵入注入 AI 策略组）
└── LICENSE                      # MIT License
```

## 方式一：使用远程 `rule-providers` 引用（推荐，自动热更新）

在你的 Mihomo / Clash 配置文件中添加以下片段即可直接订阅本仓库规则集：

```yaml
rule-providers:
  ai-platforms:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/rulekingx/mihomo-ai-rules/main/rules/ai-platforms.yaml"
    path: ./ruleset/ai-platforms.yaml
    interval: 86400

  dev-tools:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/rulekingx/mihomo-ai-rules/main/rules/dev-tools.yaml"
    path: ./ruleset/dev-tools.yaml
    interval: 86400

  streaming-media:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/rulekingx/mihomo-ai-rules/main/rules/streaming-media.yaml"
    path: ./ruleset/streaming-media.yaml
    interval: 86400

  adblock-lite:
    type: http
    behavior: classical
    url: "https://raw.githubusercontent.com/rulekingx/mihomo-ai-rules/main/rules/adblock-lite.yaml"
    path: ./ruleset/adblock-lite.yaml
    interval: 86400

rules:
  - RULE-SET,adblock-lite,REJECT
  - RULE-SET,ai-platforms,AI-Tools
  - RULE-SET,dev-tools,Dev-Tools
  - RULE-SET,streaming-media,Streaming
  - GEOSITE,cn,DIRECT
  - GEOIP,cn,DIRECT,no-resolve
  - MATCH,Proxy
```

## 方式二：Clash Verge Rev / Clash Party 一键 JS 覆写脚本

如果你不想手动修改原订阅 YAML，直接复制 [`scripts/clash-verge-override.js`](./scripts/clash-verge-override.js) 粘贴到客户端的 **「全局扩展脚本（Global Merge / Script）」** 中启用即可。脚本会自动从现有节点中筛选美 / 新 / 日 / 台节点，生成独立的 `AI-Tools` 与 `AI-Auto` 策略组，解决使用香港节点访问 ChatGPT / Claude 报 `Unsupported Country` 的问题。

## 方式三：可视化在线生成完整配置

如需按个人习惯勾选分流开关并导出完整 YAML（纯浏览器本地运行，无需上传订阅），可使用在线工具：
- [Mihomo Config Studio（在线 YAML 生成器）](https://mihomo-config-studio.pages.dev/)

## 常见问题

1. **导入后仍然提示 ChatGPT / Claude 地区不支持？**
   - 检查 `AI-Tools` 策略组当前是否选在了香港节点，手动切到美国 / 新加坡 / 日本 / 台湾节点后，清理浏览器 Cookie 重试。
2. **终端里的 `git clone`、`npm`、`pip` 或 `docker pull` 不走规则？**
   - 系统代理只接管浏览器 HTTP 流量，请在客户端中开启 **TUN 虚拟网卡模式**（Windows 需开启服务模式或管理员权限）。
3. **如果你使用的是 sing-box 1.14+ 或 v2rayN 7.x？**
   - 请查看配套仓库：[rulekingx/singbox-ruleset-templates](https://github.com/rulekingx/singbox-ruleset-templates)

## 相关 Mihomo 客户端中文文档

- **FlClash v0.9.6** 安装与排错文档：[flclash.space](https://flclash.space/)
- **Clash Verge Rev v2.6.0** 服务模式与脚本指南：[clashvergeapp.store](https://clashvergeapp.store/)
- **Clash Party v2.0.6** 配置与分流指南：[clashparty.click](https://clashparty.click/)
- **Bettbox v1.20.5** 多平台使用指南：[bettbox.cyou](https://bettbox.cyou/)
