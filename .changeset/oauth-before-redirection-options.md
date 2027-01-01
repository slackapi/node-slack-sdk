---
"@slack/oauth": patch
---

fix(oauth): pass the constructor's `installUrlOptions` to `beforeRedirection` when `handleInstallPath` is called without `installOptions`
