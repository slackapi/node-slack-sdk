---
"@slack/webhook": patch
---

fix(webhook): let ES modules import `retryPolicies` by name on Node.js 20 and 22, where `import { retryPolicies } from '@slack/webhook'` threw `SyntaxError: Named export 'retryPolicies' not found`.
