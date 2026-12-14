---
"@slack/oauth": patch
---

fix(oauth): let ES modules import `ClearStateStore`, `FileInstallationStore`, `MemoryInstallationStore` and `defaultRenderHtmlForInstallPath` by name on Node.js 20 and 22, where `import { FileInstallationStore } from '@slack/oauth'` threw `SyntaxError: Named export 'FileInstallationStore' not found`.
