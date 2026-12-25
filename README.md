<h1>
  <img src="brand/logo.svg" width="44" height="44" align="absmiddle" alt=""> NeetCode 150
</h1>

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.gif" width="800" alt="NeetCode 150, solutions in Python, each with its own test: six topics from Arrays and Hashing to Linked Lists.">
  </picture>
</p>

<p>
  <a href="pyproject.toml"><img src="https://img.shields.io/badge/Python-code-DDD7F4?style=flat-square&labelColor=211B42&logo=python&logoColor=DDD7F4" alt="Written in Python"></a>
  <a href="README.md#test"><img src="https://img.shields.io/badge/unittest-tests-DDD7F4?style=flat-square&labelColor=211B42" alt="Tested with unittest"></a>
  <a href="pyproject.toml"><img src="https://img.shields.io/badge/Black-format-DDD7F4?style=flat-square&labelColor=211B42" alt="Formatted with Black"></a>
  <a href=".flox/env/manifest.toml"><img src="https://img.shields.io/badge/Flox-dev%20env-DDD7F4?style=flat-square&labelColor=211B42" alt="Developed and checked with Flox"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/PolyForm%20Shield%201.0.0-license-DDD7F4?style=flat-square&labelColor=211B42" alt="PolyForm Shield 1.0.0 license"></a>
</p>

Forty-one Python solutions from <a href="https://neetcode.io/roadmap">NeetCode’s Road Map</a>, grouped by topic, each with its own test.

## Folder Structure

The repository is organized based on the categories from NeetCode's Road Map.

## Prerequisites

- Python 3.9 or above should be installed.
- Some problems may require [LeetCode Premium](https://leetcode.com/subscribe).
- [Black](https://black.readthedocs.io/en/stable/) formatter should be installed to ensure consistent code formatting.

## Test

Clone the repository:

```bash
git clone https://github.com/daily-coding-problem/neetcode-150
```

Change directories into the repository:

```bash
cd neetcode-150
```

Execute tests:

```bash
python -m unittest discover -s . -p "*.py"
```

- `-s`: Specifies the start directory for discovery (`.` means the current directory)
- `-p`: Specifies the pattern of Python files to search for tests (in this case `*.py` meaning all `.py` files)

The maintainers also run the format check and the unit tests with Bellows, their local check runner. It needs [Flox](https://flox.dev) and Bellows on your computer; the check fetches Black 25.11.0 itself. Bellows checks committed changes only, so commit first. Refresh `origin/main`, then run:

```bash
git fetch origin
bellows verify --repository daily-coding-problem/neetcode-150 --base origin/main --profile local
```

The command runs the two checks in `.bellows.yml` inside the Flox environment in `.flox/`:

- Format: Black 25.11.0 in check mode over the whole repository.
- Unit tests: `python -m unittest discover` on Python 3.9, managed by uv.

The hosted GitHub format check ran by itself on every push and pull request, on Ubuntu, and showed its result beside the pull request. The hosted unit test workflow ran on pushes to `main` and on pull requests into `main`, on the newest Python 3.x. Bellows runs only when someone runs it on their own computer, on Python 3.9, and it posts no status on pull requests.

## _Why Python for Coding Interviews?_

Python is often recommended for coding interviews due to several compelling reasons:

-  **Readability**: Python is a high-level language known for its clear and concise syntax, making it easy to read and write. This can be especially helpful during interviews where you need to quickly convey your thought process.

-  **Simplicity**: With its straightforward syntax, Python allows you to focus on solving problems rather than getting bogged down by complex language rules. This simplicity can help you implement solutions more efficiently during an interview.

-  **Extensive Libraries**: Python boasts a vast ecosystem of libraries and frameworks, such as NumPy and pandas, which can be leveraged to solve complex problems more easily. This can be a significant advantage when tackling algorithmic challenges.

-  **Strong Community Support**: Python has a large and active community of developers. This means there are plenty of resources, tutorials, and forums available to help you learn and troubleshoot any issues you might face.

These attributes make Python a preferred choice for many candidates preparing for coding interviews.
To learn more about Python and its applications in coding interviews,
check out the _Python for Coding Interviews_ course on [NeetCode](https://neetcode.io/courses) where you will learn effective Python for coding interviews.
