import { describe, expect, it } from 'vitest';
import { buildPolicy, inlineScriptHashes } from './generate-csp.ts';

// Reference value: printf 'alert(1)' | openssl dgst -sha256 -binary | base64
const ALERT_HASH = "'sha256-bhHHL3z2vDgxUt0W3dWQOrprscmda2Y5pLsLg4GF+pI='";

describe('inlineScriptHashes', () => {
  it('hashes the exact content of inline scripts', () => {
    expect(inlineScriptHashes('<script>alert(1)</script>')).toEqual([ALERT_HASH]);
  });

  it('includes inline scripts with attributes, like module scripts', () => {
    expect(inlineScriptHashes('<script type="module" async="">alert(1)</script>')).toEqual([
      ALERT_HASH,
    ]);
  });

  it('skips external and empty scripts', () => {
    expect(inlineScriptHashes('<script src="/theme-init.js"></script><script></script>')).toEqual(
      [],
    );
  });
});

describe('buildPolicy', () => {
  it('allows same-origin scripts plus each hash once, never unsafe-inline', () => {
    const policy = buildPolicy([ALERT_HASH, ALERT_HASH]);

    expect(policy).toContain(`script-src 'self' ${ALERT_HASH};`);
    expect(policy).not.toContain('unsafe-inline');
  });
});
