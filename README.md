# Mihomo / Clash AI 与流媒体分流规则模板

适用于 **Mihomo (Clash Meta)** 内核客户端（包括 **FlClash**、**Bettbox**、**Clash Verge Rev**、**Clash Party**、**Clash Mi**、**Clash iOS**）的轻量级分流覆写配置文件。

## 功能说明

- **AI 独立分流（`AI-Tools`）**：将 **OpenAI / ChatGPT**、**Claude**、**Google Gemini**、**Perplexity** 与 **Meta AI** 域名自动分配至美国 / 新加坡 / 日本 / 台湾节点，避免日常走香港低延迟节点时触发“地区不支持”限制。
- **国际流媒体分流（`Streaming`）**：自动将 **Netflix**、**Disney+**、**YouTube** 归入独立策略组，方便按需切换解锁地区。
- **国内直连省流量**：基于 `GEOSITE,cn` 与 `GEOIP,cn` 自动直连国内网站与常用应用，不影响国内网速。

## 使用方法

1. 直接下载或引用本仓库中的 [`mihomo-ai-ruleset.yaml`](./mihomo-ai-ruleset.yaml)，导入客户端的「覆写（Override）」配置中即可生效；
2. 如需按自己的需求可视化勾选开关并一键导出完整 YAML，可使用纯浏览器本地生成的在线工具：[Mihomo Config Studio](https://mihomo-config-studio.pages.dev/)。

## 相关客户端文档

- **FlClash** 安装与排错文档：[flclash.space](https://flclash.space/)
- **Bettbox** 多平台使用指南：[bettbox.cyou](https://bettbox.cyou/)
