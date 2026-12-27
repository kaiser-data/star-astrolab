"""Both workflows that build the reports index must check out full git history.

build_index.py takes each guide's `created` date from the commit that added it.
actions/checkout fetches one commit by default; in such a checkout git reports
that commit as the one that added every file, so all guides get the same date.
"""
import os
import re

import pytest

WORKFLOWS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                         ".github", "workflows")


@pytest.mark.parametrize("name", ["refresh-data.yml", "deploy.yml"])
def test_index_building_workflow_checks_out_full_history(name):
    with open(os.path.join(WORKFLOWS, name)) as f:
        steps = re.split(r"\n      - ", f.read())
    checkouts = [s for s in steps if s.startswith("uses: actions/checkout@")]
    assert checkouts, f"{name}: no checkout step found"
    for step in checkouts:
        assert re.search(r"^          fetch-depth: 0\b", step, re.M), (
            f"{name}: checkout needs `fetch-depth: 0`")
