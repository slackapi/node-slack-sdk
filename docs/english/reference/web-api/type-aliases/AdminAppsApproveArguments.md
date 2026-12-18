[@slack/web-api](../index.md) / AdminAppsApproveArguments

# Type Alias: AdminAppsApproveArguments

```ts
type AdminAppsApproveArguments = AppOrRequestID & TeamOrEnterpriseID & TokenOverridable & object;
```

Defined in: [packages/web-api/src/types/request/admin/apps.ts:55](https://github.com/slackapi/node-slack-sdk/blob/main/packages/web-api/src/types/request/admin/apps.ts#L55)

## Type Declaration

### allow\_child\_auto\_install?

```ts
allow_child_auto_install?: boolean;
```

#### Description

Auto-create an Admin-Approved App automation rule that pre-approves future child app installs
from this manager app.

### bot\_scopes?

```ts
bot_scopes?: string;
```

#### Description

Bot scopes to approve for the app

### user\_scopes?

```ts
user_scopes?: string;
```

#### Description

User scopes to approve for the app
