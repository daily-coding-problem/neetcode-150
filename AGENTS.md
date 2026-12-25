# Agent notes

Checks run locally with Bellows, the maintainers' local check runner. There are no hosted workflows.

Bellows checks committed changes only. Commit first, then run this before pushing or opening a pull request:

```bash
git fetch origin
bellows verify --repository daily-coding-problem/neetcode-150 --base origin/main --profile local
```

It runs the checks in `.bellows.yml` inside the Flox environment in `.flox/`: Black 25.11.0 in check mode, and the unit tests on uv's Python 3.9.

Keep Black at 25.11.0 in `.bellows.yml`: it is the last release that runs on Python 3.9.
