# NeetCode 150 Solutions
[![License: PolyForm Shield 1.0.0](https://img.shields.io/badge/License-PolyForm%20Shield%201.0.0-blue.svg)](https://polyformproject.org/licenses/shield/1.0.0/)

![Python](https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Pytest](https://img.shields.io/badge/-Pytest-0A9EDC?style=flat-square&logo=pytest&logoColor=white)
![LeetCode](https://img.shields.io/badge/-LeetCode-FF4B00?style=flat-square&logo=leetcode&logoColor=white)

This is a repository that contains solutions to all of 🗺️ [NeetCode's Road Map](https://neetcode.io/roadmap).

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
