# Backlog Cleaner

Atlassian Forge app for Jira (Codegeist 2026). Scans up to 100 issues via Jira REST API, detects duplicate summaries (normalized), flags issues not updated in 30+ days that are not Done. Scope: `read:jira-work` only, read-only.

## Deploy
Requires Node 20+ and an Atlassian account / Jira Cloud site where you are admin.
```bash
npm install
npx forge login          # Atlassian email + API token
npx forge register       # writes real app id into manifest.yml
npx forge deploy
npx forge install        # pick Jira site; or: npx forge install --demo-site
```
Then in Jira: Apps > Backlog Cleaner.

## Test
```bash
npm test   # duplicate + stale logic, PASS expected
```
Demo video: `demo.mp4` (40s).
