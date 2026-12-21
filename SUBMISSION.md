# Codegeist 2026 submission — Backlog Cleaner
Category: Apps for Software Teams
Tagline: Find duplicate and stale Jira issues in one click.
Description: Backlog Cleaner is an Atlassian Forge app for Jira. It scans up to 100 issues through the Jira REST API, normalizes summaries to detect duplicates, and flags issues not updated in 30+ days that are not Done. Built with Forge UI Kit, @forge/resolver and @forge/api (read:jira-work scope only).
Testing instructions: Install via the Forge installation link, open Apps > Backlog Cleaner in Jira, wait for the scan, review duplicate pairs and stale keys.
Demo video: demo.mp4 (upload public to YouTube, under 5 min)

## 2026-12-21 cloud prep done
- manifest.yml fixed: render:native, route, runtime nodejs24.x/arm64, placeholder app id removed so `forge register` writes real id.
- src/index.js: removed require() mixed with ESM imports, logic inlined.
- README.md + .gitignore added for public repo.
- npm test PASS. demo.mp4 40s, 123901 bytes.
- Forge CLI 16.2.0 present locally; lint blocked in cloud (config chown EPERM / analytics prompt non-TTY), not a code error.

## Blockers (need parent browser / user)
1. Atlassian API token for mlhome99@163.com -> forge login -> register (App ID) -> deploy -> install --demo-site -> installation link for Devpost.
2. YouTube public upload of demo.mp4 (needs Google/YouTube login) -> video URL.
3. Public GitHub repo push (user approved) -> repo URL.
4. Devpost draft: fill installation link + App ID + video URL, submit before 2026-12-23 04:00 CST.
