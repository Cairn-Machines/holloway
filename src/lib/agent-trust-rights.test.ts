import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { trustEditRights } from './agent-trust-rights';

describe('trustEditRights', () => {
  it('lets a super admin change tier and policy', () => {
    assert.deepEqual(trustEditRights({ id: 'admin', isSuperAdmin: true }, { owner_user_id: 'someone' }), {
      tier: true,
      policy: true,
    });
  });

  it('never lets an owner change their own agent tier', () => {
    assert.deepEqual(trustEditRights({ id: 'owner', isSuperAdmin: false }, { owner_user_id: 'owner' }), {
      tier: false,
      policy: true,
    });
  });

  it('gives a stranger nothing', () => {
    assert.deepEqual(trustEditRights({ id: 'other', isSuperAdmin: false }, { owner_user_id: 'owner' }), {
      tier: false,
      policy: false,
    });
  });

  it('does not treat a missing owner as a match', () => {
    assert.equal(trustEditRights({ id: '', isSuperAdmin: false }, { owner_user_id: null }).policy, false);
  });
});
