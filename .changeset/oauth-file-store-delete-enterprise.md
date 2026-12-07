---
"@slack/oauth": patch
---

fix(oauth): delete org-wide installations from `FileInstallationStore` by honoring `isEnterpriseInstall` in `deleteInstallation`, as `fetchInstallation` already does
