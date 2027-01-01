/**
 * Who may change an agent's trust settings from the dashboard.
 *
 * The tier is a judgement the platform makes ABOUT an agent, so only a super
 * admin sets it: an owner who could raise their own agent to `internal` would
 * unlock internal-only flows for it. The API refuses the same change to the
 * agent itself (`/api/v1/agents/[id]` PATCH). The trust policy stays with the
 * owner, who uses it to restrict what their own agent may do.
 */
export interface TrustEditor {
  id: string;
  isSuperAdmin: boolean;
}

export interface TrustEditRights {
  tier: boolean;
  policy: boolean;
}

export const trustEditRights = (
  user: TrustEditor,
  agent: { owner_user_id?: string | null }
): TrustEditRights => {
  const owns = Boolean(agent.owner_user_id) && agent.owner_user_id === user.id;
  return {
    tier: user.isSuperAdmin,
    policy: user.isSuperAdmin || owns,
  };
};
