import assert from 'node:assert/strict';
import { IncomingMessage, ServerResponse } from 'node:http';
import { Socket } from 'node:net';
import { describe, it, mock } from 'node:test';

import { type CallbackOptions, defaultCallbackSuccess, escapeHtml } from './callback-options';
import { MissingStateError } from './errors';

describe('CallbackOptions', async () => {
  it('should have success and failure', async () => {
    const callbackOptions: CallbackOptions = {
      success: async (installation, options, req, resp) => {
        assert.ok(installation);
        assert.ok(options);
        assert.ok(req);
        assert.ok(resp);
      },
      failure: async (installation, options, req, resp) => {
        assert.ok(installation);
        assert.ok(options);
        assert.ok(req);
        assert.ok(resp);
      },
    };
    assert.ok(callbackOptions);
    const installation = {
      enterprise: undefined,
      team: {
        id: 'T111',
      },
      bot: {
        id: 'B111',
        userId: 'W111',
        scopes: ['commands'],
        token: 'xoxb-',
      },
      user: {
        id: 'W222',
        scopes: undefined,
        token: undefined,
      },
    };
    const options = {
      scopes: ['commands', 'chat:write'],
    };
    const req = new IncomingMessage(new Socket());
    const resp = new ServerResponse(req);
    callbackOptions.success?.(installation, options, req, resp);

    const error = new MissingStateError();
    callbackOptions.failure?.(error, options, req, resp);
  });

  it('should escape special characters when using the default page rendering', async () => {
    assert.strictEqual(escapeHtml('slack://app?team=T111&id=A111'), 'slack://app?team=T111&amp;id=A111');
    assert.strictEqual(
      escapeHtml('https://www.example.com?foo=bar&baz=123'),
      'https://www.example.com?foo=bar&amp;baz=123',
    );
    assert.strictEqual(escapeHtml('<b>test</b>'), '&lt;b&gt;test&lt;/b&gt;');
  });
  it('should redirect an org-wide install to add the app to workspaces', async () => {
    const installation = {
      appId: 'A111',
      enterprise: {
        id: 'E111',
      },
      enterpriseUrl: 'https://test.enterprise.slack.com/',
      isEnterpriseInstall: true as const,
      team: undefined,
      bot: {
        id: 'B111',
        userId: 'W111',
        scopes: ['commands'],
        token: 'xoxb-',
      },
      user: {
        id: 'W222',
        scopes: undefined,
        token: undefined,
      },
    };
    const req = new IncomingMessage(new Socket());
    const resp = new ServerResponse(req);
    const end = mock.method(resp, 'end');
    defaultCallbackSuccess(installation, undefined, req, resp);
    const html = end.mock.calls[0].arguments[0];
    assert.ok(html.includes('URL=https://test.enterprise.slack.com/manage/integrations/profile/A111/workspaces/add"'));
  });
  // TODO: tests for default callbacks
});
