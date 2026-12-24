# Bettbox v1.20.5 Multi-Platform Setup & WebDAV Sync Guide

> Verified: `2026-12-24` · Applies to **Bettbox v1.20.5** (Windows / macOS / Linux / Android)

## 1. Why Bettbox + Modular Mihomo Rules

**Bettbox** is a Flutter-based Mihomo (Clash Meta) client designed for low memory overhead and cross-device configuration sync. Pairing it with remote `rule-providers` keeps AI tools (ChatGPT, Claude, Gemini, Cursor) and developer registries (GitHub, Docker, npm, PyPI) routed consistently across desktop and Android without editing every subscription manually.

- Chinese Install & Feature Guide: [bettbox.cyou](https://bettbox.cyou/)
- Desktop Alternative (Service Mode & JS Override): [clashvergeapp.store](https://clashvergeapp.store/)

## 2. Recommended WebDAV Sync Workflow

1. Store your base subscription and override script in any WebDAV-compatible drive (e.g., Nutstore / Nextcloud / Cloudflare R2 WebDAV gateway).
2. Enable **Profiles → WebDAV Sync** on your primary desktop client first and push a clean snapshot.
3. On Android or secondary laptops, pull the snapshot and apply [`../scripts/flclash-override.yaml`](../scripts/flclash-override.yaml) so encrypted DoH + FakeIP stays active on mobile carrier networks.

## 3. Common Troubleshooting

### A. TUN Mode Fails to Start on Windows
- Run Bettbox as Administrator once or install the system TUN service.
- Verify no conflicting Clash Verge Rev / FlClash TUN adapter is still holding `198.18.0.1/16`.

### B. Subscription Connects but AI / Dev Pages Time Out
- Switch the `AI-Tools` group from HK/CN-adjacent nodes to **US / SG / JP / TW**.
- Confirm `enhanced-mode: fake-ip` and `fallback-filter` from [`../scripts/flclash-override.yaml`](../scripts/flclash-override.yaml) are active to prevent ISP DNS hijacking.
