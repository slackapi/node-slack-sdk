import type { OptionalArgument } from '../../helpers';

import type { TokenOverridable } from '../common';

// https://docs.slack.dev/reference/methods/admin.audit.anomaly.allow.getItem
export type AdminAuditAnomalyAllowGetItemArguments = OptionalArgument<TokenOverridable>;

// https://docs.slack.dev/reference/methods/admin.audit.anomaly.allow.updateItem
export type AdminAuditAnomalyAllowUpdateItemArguments = OptionalArgument<
  TokenOverridable & {
    /** @description allow list of IPv4 addresses using cidr notation in the Enterprise organization configuration */
    trusted_cidr?: string[];
    /** @description allow list of Autonomous System Numbers (ASN) in the Enterprise organization configuration */
    trusted_asns?: number[];
  }
>;
