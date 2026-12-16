---
workflow: sdd-reconcile
status: draft
---
# Reconciliation: <capability name>

- Date: YYYY-MM-DD
- Capability / scope: <one capability or incoming change area>
- Inspected revision: <git SHA / branch if applicable>
- Inspected sources: <exact modules, routes, and test files reviewed>
- Not inspected / limits: <explicit boundaries where inspection stopped>

## 1. Implementation & Tests Agree

_Code and existing automated tests match, but still require product owner confirmation before canonizing into `.feature` specs._

| Behavior | Evidence (code + tests) | PO Decision (`codified-baseline` / `fix-in-change` / `known-debt` / `out-of-scope`) |
| --- | --- | --- |
| <observable user-facing behavior> | <file:line + test reference> | pending |

## 2. Implicit / Untested

_Code exhibits this behavior without automated test coverage. Confirm whether to preserve or change._

| Behavior | Evidence (code) | Question for PO | PO Decision |
| --- | --- | --- | --- |
| <observable behavior or default> | <file:line> | Preserve or change? | pending |

## 3. Suspicious / Contradictory (Blocked from Canonization)

_Potential bugs, edge-case traps, or cross-route inconsistencies. Do not codify into `.feature` until resolved._

| Issue | Evidence | Conflict / Risk | PO Decision (`fix-in-change` / `known-debt` / `preserve`) |
| --- | --- | --- | --- |
| <contradiction or suspected bug> | <file:line / test ref> | <why this looks wrong or inconsistent> | pending |

## Reconciled Outcome

_Complete after product owner review._

- Baseline `.feature` codified: <path(s) or none>
- Handed to `sdd-change` (`fix-in-change`): <bulleted items or none>
- Deferred (`known-debt`): <bulleted items or none>
- Verification: <exact baseline `.feature` run command and outcome>
