# Box-carry, small break

Diagnostic, hand-edited, not a FARM output. FARM's hard machine for the falling box
(`tpl-chain-response-1-goal-carry`) learns the 100% and 75% fall setups and not the 50% and 25% ones;
its soft twin learns all four. The paying test (`../box-carry-fallpay/`) changed nothing, so this test
changes only the size of the break: same hard machine, same end of the machine at the break (state `u6`),
break reward -1 instead of -10 (2026-12-10).

Source bundle: `../box-carry/bundles/farm/tpl-chain-response-1-goal-carry` (the stored one). In the copy under
`bundles/farm/` only the ten `REWARD_FUNCTION` rows whose next state is `u6` differ in `reward_machine.txt`
(each raised by 9; `manifest.json` still holds the original text; the plan check was rerun on the copy and passes):

| Rows (from state, to `u6`) | Old | New |
| --- | --- | --- |
| `u1`, 4 rows | -10 | -1 |
| `u4`, 2 rows | -11 | -2 |
| `u5`, 4 rows | -11 | -2 |

Suite file: `runs.yaml` (suite `box-carry-smallbreak`, FARM, the 50% and 25% setups, seeds 1 to 3, 1.5M steps:
6 runs, the same settings as `../box-carry/runs-fall-odds.yaml`). Runs:
`outputs/runs/bench__box-carry-smallbreak__<card>__farm__ppo/`, judged like the reported runs.
