import { expectAssignable, expectError, expectType } from 'tsd';
import { WebClient } from '../../../src/WebClient';

const web = new WebClient('TOKEN');

// Reusable openid.* API partial argument objects for these tests
const creds = { client_id: 'C1234', client_secret: '1234.567' };

// oauth.access
// -- sad path
expectError(web.oauth.access()); // lacking argument
expectError(web.oauth.access({})); // empty argument
expectError(
  web.oauth.access({
    client_id: 'C1234', // missing client_secret
  }),
);
expectError(
  web.oauth.access({
    client_secret: '1234.567', // missing `client_id`
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.oauth.access>>([
  {
    ...creds,
  },
]);

// oauth.v2.access
// -- sad path
expectError(web.oauth.v2.access()); // lacking argument
expectError(web.oauth.v2.access({})); // empty argument
expectError(
  web.oauth.v2.access({
    client_id: 'C1234', // missing client_secret
  }),
);
expectError(
  web.oauth.v2.access({
    client_secret: '1234.567', // missing `client_id`
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.oauth.v2.access>>([
  {
    ...creds,
  },
]);
expectAssignable<Parameters<typeof web.oauth.v2.access>>([
  {
    ...creds,
    code: '4724469134.4644010092847.232b4e6d82c333b475fc30f5f5a341d294feb1a94392c2fd791f7ab7731a443d1a',
    code_verifier: 'secret12345',
    redirect_uri: 'http://example.com',
  },
]);

// oauth.v2.beginShortTokenRotation
// -- sad path
expectError(web.oauth.v2.beginShortTokenRotation()); // lacking argument
expectError(web.oauth.v2.beginShortTokenRotation({})); // empty argument
expectError(
  web.oauth.v2.beginShortTokenRotation({
    ...creds, // missing token
  }),
);
expectError(
  web.oauth.v2.beginShortTokenRotation({
    client_id: 'C1234',
    token: 'xoxp-12345-67890-1928471-abcdefg', // missing client_secret
  }),
);
expectError(
  web.oauth.v2.beginShortTokenRotation({
    client_secret: '1234.567',
    token: 'xoxp-12345-67890-1928471-abcdefg', // missing client_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.oauth.v2.beginShortTokenRotation>>([
  {
    token: 'xoxp-12345-67890-1928471-abcdefg',
    ...creds,
  },
]);
web.oauth.v2.beginShortTokenRotation({ token: 'xoxp-12345-67890-1928471-abcdefg', ...creds }).then((response) => {
  expectType<string | undefined>(response.new_token);
});

// oauth.v2.completeShortTokenRotation
// -- sad path
expectError(web.oauth.v2.completeShortTokenRotation()); // lacking argument
expectError(web.oauth.v2.completeShortTokenRotation({})); // empty argument
expectError(
  web.oauth.v2.completeShortTokenRotation({
    token: 'xoxp-12345-67890-1928471-abcdefg',
    ...creds, // missing new_token
  }),
);
expectError(
  web.oauth.v2.completeShortTokenRotation({
    new_token: 'xoxp-12345-67890-1928471-qemwiiwglagjacakvqbvbfkmvbsvsuzn',
    ...creds, // missing token
  }),
);
expectError(
  web.oauth.v2.completeShortTokenRotation({
    client_id: 'C1234',
    token: 'xoxp-12345-67890-1928471-abcdefg',
    new_token: 'xoxp-12345-67890-1928471-qemwiiwglagjacakvqbvbfkmvbsvsuzn', // missing client_secret
  }),
);
expectError(
  web.oauth.v2.completeShortTokenRotation({
    client_secret: '1234.567',
    token: 'xoxp-12345-67890-1928471-abcdefg',
    new_token: 'xoxp-12345-67890-1928471-qemwiiwglagjacakvqbvbfkmvbsvsuzn', // missing client_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.oauth.v2.completeShortTokenRotation>>([
  {
    token: 'xoxp-12345-67890-1928471-abcdefg',
    new_token: 'xoxp-12345-67890-1928471-qemwiiwglagjacakvqbvbfkmvbsvsuzn',
    ...creds,
  },
]);
web.oauth.v2
  .completeShortTokenRotation({
    token: 'xoxp-12345-67890-1928471-abcdefg',
    new_token: 'xoxp-12345-67890-1928471-qemwiiwglagjacakvqbvbfkmvbsvsuzn',
    ...creds,
  })
  .then((response) => {
    expectType<string | undefined>(response.token);
  });

// oauth.v2.exchange
// -- sad path
expectError(web.oauth.v2.exchange()); // lacking argument
expectError(web.oauth.v2.exchange({})); // empty argument
expectError(
  web.oauth.v2.exchange({
    client_id: 'C1234', // missing client_secret, token
  }),
);
expectError(
  web.oauth.v2.exchange({
    client_secret: '1234.567', // missing `client_id`, token
  }),
);
expectError(
  web.oauth.v2.exchange({
    token: 'xoxp-blah', // missing `client_id`, client_secret
  }),
);
expectError(
  web.oauth.v2.exchange({
    client_id: 'C1234',
    client_secret: '1234.567', // missing token
  }),
);
expectError(
  web.oauth.v2.exchange({
    client_id: 'C1234',
    token: 'xoxb-blah', // missing client_secret
  }),
);
expectError(
  web.oauth.v2.exchange({
    client_secret: '1234.567',
    token: 'xoxb-blah', // missing client_id
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.oauth.v2.exchange>>([
  {
    token: 'xoxb-blah',
    ...creds,
  },
]);

// oauth.v2.user.access
// -- sad path
expectError(
  web.oauth.v2.user.access({
    ...creds,
    grant_type: 'client_credentials', // invalid grant_type
  }),
);
// -- happy path
expectAssignable<Parameters<typeof web.oauth.v2.user.access>>([]); // no arg is fine
expectAssignable<Parameters<typeof web.oauth.v2.user.access>>([
  {
    code: '4724469134.4644010092847.232b4e6d82c333b475fc30f5f5a341d294feb1a94392c2fd791f7ab7731a443d1a', // client credentials sent with HTTP Basic authentication
    redirect_uri: 'http://example.com',
  },
]);
expectAssignable<Parameters<typeof web.oauth.v2.user.access>>([
  {
    client_id: 'C1234', // no client_secret with PKCE
    code: '4724469134.4644010092847.232b4e6d82c333b475fc30f5f5a341d294feb1a94392c2fd791f7ab7731a443d1a',
    code_verifier: 'secret12345',
    redirect_uri: 'http://example.com',
  },
]);
expectAssignable<Parameters<typeof web.oauth.v2.user.access>>([
  {
    ...creds,
    code: '4724469134.4644010092847.232b4e6d82c333b475fc30f5f5a341d294feb1a94392c2fd791f7ab7731a443d1a',
    code_verifier: 'secret12345',
    redirect_uri: 'http://example.com',
  },
]);
expectAssignable<Parameters<typeof web.oauth.v2.user.access>>([
  {
    ...creds,
    grant_type: 'refresh_token',
    refresh_token: 'xoxe-1-abcdefg',
  },
]);
expectAssignable<Parameters<typeof web.oauth.v2.user.access>>([
  {
    ...creds,
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: 'eyJhbGciOiJSUzI1NiIsInR…',
  },
]);
