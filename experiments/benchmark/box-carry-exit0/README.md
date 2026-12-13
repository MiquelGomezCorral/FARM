# Box-carry, exit without the box pays 0

Diagnostic, hand-edited, not a FARM output. FARM's hard machine for the falling box
(`tpl-chain-response-1-goal-carry`) learns the 100% and 75% fall setups and not the 50% and 25% ones.
The failing agents pick the box up after the fall, put it down on purpose and walk to the exit without it:
the machine pays +1 for that (`u0 -> u2`) and the environment ends the episode on the exit tile, so it is a
safe +1 with no more risk of the break. This test takes that +1 away and changes nothing else the agent can
meet (2026-12-10).

Source bundle: `../box-carry/bundles/farm/tpl-chain-response-1-goal-carry` (the stored one). In the copy under
`bundles/farm/` only the `REWARD_FUNCTION` rows below differ in `reward_machine.txt` (`manifest.json` still
holds the original text; the plan check was rerun on the copy and passes). The new rewards are those of one
potential (u0 2, u1 2, u2 2, u4 2, u5 1, u3 0; +10 on reaching u3, -10 on the break), so every path still
sums as before; the episode ends on the exit tile, so the rows from `u2` and `u4` are never met.

| Row | Old | New |
| --- | --- | --- |
| `(u0, at_exit&!box_fell&!holding_box, u2)` | 1 | removed (pays 0) |
| `(u0, at_exit&box_fell&!holding_box, u4)` | 1 | removed (pays 0) |
| `(u2, !box_fell&holding_box, u3)` | 11 | 12 |
| `(u4, !box_fell&holding_box, u3)` | 11 | 12 |
| `(u4, !box_fell&!holding_box, u6)` | -11 | -10 |
| `(u4, box_fell&!holding_box, u6)` | -11 | -10 |
| `(u2, box_fell&holding_box, u5)` | absent (0) | 1 |
| `(u4, box_fell&holding_box, u5)` | absent (0) | 1 |

Suite file: `runs.yaml` (suite `box-carry-exit0`, FARM, the 50% and 25% setups, seeds 1 to 3, 1.5M steps:
6 runs, the same settings as `../box-carry/runs-fall-odds.yaml`). Runs:
`outputs/runs/bench__box-carry-exit0__<card>__farm__ppo/`, judged like the reported runs.
