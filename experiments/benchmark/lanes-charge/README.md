# Lanes charge diagnostic (2026-12-03)

Asks why FARM stops learning the top lane of the zombie lanes once a soft rule is in its RM. A soft rule raises the
hard charge from -10 to -96.0959. These runs change only the size of the charges:

- `lanes-guard-big`: the top-lane RM with the charge at -96.0959 and no soft rule (is the size alone enough to fail?).
- `lanes-guard-cacti-scaled`, `lanes-rules-scaled`, `lanes-sides-scaled`: the RMs with a soft rule, every charge
  divided by 9.60959, so the hard charge is -10 again and the pay order is kept (does the smaller size learn?).

Cards: `tasks.json` (copies of the lanes cards, only `bundle_of` changes). Runs: `runs-wave1.yaml`, `runs-wave2.yaml`.
Built by `.git/agent-memory/plans/lanes-charge-20261203/setup.py`.
