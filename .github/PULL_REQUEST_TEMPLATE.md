<!-- Title the PR for the outcome. Remove optional sections that do not apply. -->
## Problem

<!-- Who ran into what? Give the shortest reproduction or explain the need. -->

## Change

<!-- What can someone do now? Explain the approach briefly. -->

## Before & After

<!-- Visible changes only. Use matching screenshots uploaded to GitHub. For interaction or motion put the GitHub recording URL on its own line below the table. -->
| Before | After |
| --- | --- |
| | |

## Surfaces

<!-- List affected clients or environments. Use Tested, Partial or Untested. Give the observation or gap for each. Omit for docs and internal work with no client impact. -->
| Surface | Status | Verification |
| --- | --- | --- |
| | | |

## Scope

<!-- What stays unchanged? Link related issues when applicable. -->

## Proof

<!-- Summarize the observed result in one sentence here. -->

UI: <!-- none, visual or interaction -->

<details>
<summary>Verification</summary>

<!-- - `command` on FULL_HEAD_SHA (exit 0) observed result -->
Fails without the change: <!-- base result or why a comparison is unavailable -->
Evidence level: <!-- reproduced in the app | ran it | walked through | cited line | asserted -->
Safe because: <!-- specific fact checked -->
Not checked: <!-- limitations or none -->

</details>

## Risk

<details>
<summary>Risk and rollback</summary>

- Tier: <!-- low, medium or high and reason -->
- Who notices: <!-- affected people -->
- Reaches: <!-- where this takes effect -->
- Undo: <!-- concrete rollback -->
- Release note: <!-- plain sentence or none -->

</details>

## Review

<details>
<summary>Review record</summary>

Verifier: <!-- PASS or PASS+NOTES by reviewer on FULL_HEAD_SHA, or pending -->
<!-- Record required project reviews and approvals here. -->

</details>

## How I checked it
<!-- Commands you ran and what they showed. For the control page: the browser widths you tried and what you clicked. For hardware docs: what you measured. -->

- [ ] `node --test 'web/test/*.test.mjs'` passes
- [ ] No service manuals or datasheets added (links only)
- [ ] Safety notes still hold
