# Box-carry, fall and pick-up paid

FARM's hard machine for the falling box (`tpl-chain-response-1-goal-carry`) pays 0 when the box falls
(u0 -> u1) and 0 when it is picked up (u1 -> u0); the soft machine pays -1 and +1. Here the hard
machine gets -1 on the fall and +1 on the pick-up. This is a hand edit of two rewards, not a FARM output;
the author ordered it on 2026-12-10, after the thesis, to compare with the reported hard FARM runs.
Source bundle: `../box-carry/bundles/farm/tpl-chain-response-1-goal-carry`; in the copy under `bundles/farm/`
only two rows of `reward_machine.txt` differ (`manifest.json` still holds the original text; the plan check
was rerun on the copy and passes). Suite file: `runs.yaml` (suite `box-carry-fallpay`, FARM, the four setups
100%, 75%, 50% and 25%, seeds 1 to 3, 1.5M steps: 12 runs, the same settings as `../box-carry/runs-fall-odds.yaml`).
Results: `outputs/runs/bench__box-carry-fallpay__<card>__farm__ppo/`, judged like the reported runs.
