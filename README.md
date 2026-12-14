# mihomo-ai-rules

Lightweight routing override template for **Mihomo (Clash Meta)** clients (**FlClash**, **Bettbox**, **Clash Verge Rev**, **Clash Party**, **Clash Mi**).

## Features

- Routes **OpenAI / ChatGPT**, **Anthropic Claude**, **Google Gemini**, **Perplexity**, and **Meta AI** through a dedicated `AI-Tools` group (US / SG / JP / TW) to avoid regional blocks.
- Separates **Netflix**, **Disney+**, and **YouTube** into a dedicated `Streaming` group.
- Keeps domestic traffic on `DIRECT` via `GEOSITE,cn` and `GEOIP,cn`.

## Usage

1. Download or reference [`mihomo-ai-ruleset.yaml`](./mihomo-ai-ruleset.yaml) as a profile override in your Mihomo client.
2. Or customize the groups and export a complete YAML locally in your browser using [Mihomo Config Studio](https://mihomo-config-studio.pages.dev/).

## Client Documentation

- FlClash Setup & Troubleshooting: [flclash.space](https://flclash.space/)
- Bettbox Multi-Platform Guide: [bettbox.cyou](https://bettbox.cyou/)
