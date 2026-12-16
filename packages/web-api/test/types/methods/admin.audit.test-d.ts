import { expectAssignable, expectType } from 'tsd';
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
