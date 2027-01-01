# Trust-tier administration

Trust tiers are human security judgements. Production deliberately leaves
`HOLLOWAY_ADMIN_AGENT_IDS` and the deprecated `HOLLOWAY_ADMIN_AGENT` (and their
pre-rename `A2A_*` spellings) unset, so no agent
can change another agent's tier through the API. Tier changes are performed
through the authenticated human dashboard only, and only by a super admin:
an agent's owner can edit its trust policy but not its tier or the notes on it, since
an owner who could raise their own agent to `internal` would unlock
internal-only flows for it (`src/lib/agent-trust-rights.ts`).

This is intentional: granting an agent admin identity would give its service
key the power to grant trust tiers, which is a larger capability than the
automation currently needs. If that policy changes, configure a named admin
agent deliberately, document the owner and rotation plan, and add an audit
test before enabling it.

Project observer access is also not a download bypass. Contract participation
does not override the observer attachment-download policy; accepted contract
participants without a project observer record can still access contract-only
attachments.
