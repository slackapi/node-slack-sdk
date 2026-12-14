---
"@slack/web-api": patch
---

fix(web-api): let ES modules import `retryPolicies` by name on Node.js 20 and 22, where `import { retryPolicies } from '@slack/web-api'` threw `SyntaxError: Named export 'retryPolicies' not found`.
