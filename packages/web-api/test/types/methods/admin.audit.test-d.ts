import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// admin.audit.anomaly.allow.getItem
// -- happy path
expectAssignable<Parameters<typeof web.admin.audit.anomaly.allow.getItem>>([]);
expectAssignable<Parameters<typeof web.admin.audit.anomaly.allow.getItem>>([{}]);
expectAssignable<Parameters<typeof web.admin.audit.anomaly.allow.getItem>>([
  {
    token: 'xoxp-...',
  },
]);
web.admin.audit.anomaly.allow.getItem().then((response) => {
  expectType<string[] | undefined>(response.trusted_cidr);
  expectType<number[] | undefined>(response.trusted_asns);
});

// admin.audit.anomaly.allow.updateItem
// -- sad path
expectError(
  web.admin.audit.anomaly.allow.updateItem({
    trusted_asns: ['34245'], // must be numbers
  }),
);
expectError(
  web.admin.audit.anomaly.allow.updateItem({
    trusted_cidr: '8.8.8.8/24', // must be an array
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.admin.audit.anomaly.allow.updateItem>>([]);
expectAssignable<Parameters<typeof web.admin.audit.anomaly.allow.updateItem>>([{}]);
expectAssignable<Parameters<typeof web.admin.audit.anomaly.allow.updateItem>>([
  {
    trusted_cidr: ['8.8.8.8/24', '8.8.4.4/22'],
    trusted_asns: [34245, 8530],
  },
]);
