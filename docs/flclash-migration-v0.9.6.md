# FlClash v0.9.6 Migration & Troubleshooting Guide (`concord-net/FlClash`)

> Verified: `2026-12-23` · Applies to **FlClash v0.9.6** (Windows / macOS / Linux / Android)

## 1. Repository Migration Notice

The upstream FlClash repository has migrated from `chen08209/FlClash` to **`concord-net/FlClash`**. If your auto-updater or old release mirror returns 404/timeouts, download the latest signed build from the official releases or domestic mirror index:

- Official Chinese Download & Mirror Index: [flclash.space/download](https://flclash.space/download)
- GitHub Upstream Releases: [github.com/concord-net/FlClash/releases](https://github.com/concord-net/FlClash/releases)

## 2. Quick Platform Architecture Selection

| Platform | Recommended Artifact | Notes |
| :--- | :--- | :--- |
| Windows 10/11 (x64) | `FlClash-*-windows-amd64-setup.exe` | Run as Administrator if enabling TUN mode |
| macOS Apple Silicon (M1–M4) | `FlClash-*-macos-arm64.dmg` | Native ARM64; run `xattr` fix below if Gatekeeper blocks |
| macOS Intel | `FlClash-*-macos-amd64.dmg` | x86_64 Macs |
| Android (Modern Phones) | `FlClash-*-android-arm64-v8a.apk` | Lock app in recents & disable battery optimization |

## 3. Common Issues & 1-Minute Fixes

### A. macOS "App is damaged and can't be opened"
```bash
sudo xattr -r -d com.apple.quarantine /Applications/FlClash.app
```
Full walkthrough: [flclash.space/articles/macos-damaged-fix](https://flclash.space/articles/macos-damaged-fix)

### B. All Nodes Show `Timeout` / `Error`
1. Sync your OS clock (deviation > 60s breaks TLS/VLESS/VMess handshakes).
2. Apply [`../scripts/flclash-override.yaml`](../scripts/flclash-override.yaml) to enforce encrypted DoH + FakeIP and eliminate ISP DNS hijacking.
3. Detailed 4-step checklist: [flclash.space/articles/all-nodes-timeout-error-fix](https://flclash.space/articles/all-nodes-timeout-error-fix)
