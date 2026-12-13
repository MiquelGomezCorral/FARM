# Lanes with the kill reward and the divided charges (2026-12-09)

Asks whether an agent holds the top lane and also defends the lower lanes when FARM's three-rule RM (top lane hard,
other lanes soft, cacti soft) has every charge divided by 9.61 (hard -10, soft -0.104) and the world's +1 per zombie
killed is added (`reward_source: both`). The full-charge RM trained with the kill reward (suite `lanes-both`) defended
the lower lanes only at gap 0; the divided RM trained without the kill reward (suite `lanes-charge`) learned the top lane.

Cards: `tasks.json`, the four `lanes-rules` cards of `lanes-both` (lane spacing 4 to 1, a gap of 3 to 0 free rows), only `id` and `bundle_of` change
(the divided bundle `lanes-rules-scaled`, here a copy in `bundles/farm/`). Runs: `runs.yaml`, 4 cards x 3 seeds = 12 runs.
Built by `.git/agent-memory/plans/lanes-kill-20261209/build_suite.py`.

The copy of `lanes-rules-scaled` has a corrected manifest: `soft_break_cost` 0.104063 (it kept the undivided 1.0, so the gate's pay-order check left the double-soft edge uncapped) and the recorded `pay_order` of `check-pay-order` (hard -10, soft -9.89597, ok); the RM text, labeling and embeddings are those of the `lanes-charge` bundle.
The pre-check still flags `compiler_text differs from reward_machine.txt` and `soft_break_cost 0.104063, main's default 1.0`: expected, not a pass; both are the hand division of the charges (thesis Table 6.9), and `compiler_text` is left undivided on purpose. The gate passes 4 of 4, `pay_order` included.
