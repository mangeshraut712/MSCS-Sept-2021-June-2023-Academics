# Contributing to MSCS Learn

A good first contribution is a small correction to one weekly explanation, a clearer error message or a test for an overlooked input. [Report a correction or suggest an example](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/issues/new/choose) if you prefer to start with a discussion.

## Make one focused change

1. Fork the repository, clone your fork and create a branch with `git switch -c improve-week-guide`.
2. Find the course in [COURSES.md](COURSES.md). Work in its study folder. Preserve the historical files under `archive/` and byte-matched files in [resources.sha256](resources.sha256). Put a corrected version alongside an original when both are educational.
3. Use invented inputs and explain the expected outcome. For a code fix, include a small test that demonstrates the old failure. When adding a coursework file, update its course’s `FILES.md` inventory.
4. Run the relevant checks below. Stage new files by name before running the repository check, which reads the Git file list.
5. Review `git diff --cached` for unintended files and personal details. Commit, push your branch to your fork and open a pull request against `main`. Include the course, a brief before-and-after example and your test results.

## Check your work

From the root of a full clone, use Python 3.10+ and Git. The repository check runs offline without installing packages. It checks local links, inventories, archived copy hashes, the generated portal and seven introductory labs.

```sh
python3 -B verify_repo.py
```

For a course change, choose a path from `python3 check.py --list`. For example, run both AI checks with the following commands.

```sh
python3 -B check.py 01-fall-2021/cs510-artificial-intelligence
python3 -B check.py --coursework 01-fall-2021/cs510-artificial-intelligence
```

For runner changes, follow the [setup instructions](README.md#setup) and run both complete suites when possible. Report which platforms or dependencies you could not check.

## Update the portal

Edit the course README, the relevant `weeks/week-NN.md` or [download table](archive/DOWNLOADS.md). Keep the numbered heading, question, resource link and worked answer structure. When adding or renaming course materials, stage them first and update [course_materials.py](course_materials.py). Each course lists related archive paths for Weeks 0–10 followed by its assessment rows in order. The generator rejects patterns with no matches. Use practice labels for substitute exercises.

Regenerate the site data with `python3 -B build_portal.py` and include [catalog.js](docs/catalog.js) in the same change. Run `python3 -B build_portal.py --check` to verify the result without rewriting it.

[Preview the site](README.md#preview-or-update-the-website) at phone and desktop widths. Check keyboard navigation, quarter selection, search, saved courses, week completion and the links you changed.

## Participation and permissions

Explain corrections respectfully and focus on the work. Do not post private student submissions, credentials, recordings or other identifying information. Contribute original work you can share under the [MIT license](LICENSE). See the [reuse guide](REUSE.md) for third-party resources and [private reporting](SECURITY.md) for sensitive issues.

### Optional browser regression check

With Node.js, npm and Google Chrome installed, run this from the repository root in a POSIX shell. It installs the browser driver in a temporary folder and opens a fresh Chrome profile, separate from your normal browser.

```sh
driver=$(mktemp -d)
npm install --prefix "$driver" playwright-core
NODE_PATH="$driver/node_modules" node tests/portal.cjs
NODE_PATH="$driver/node_modules" node tests/materials.cjs
```

The first check opens the local portal, tests five viewport widths, exercises all 17 course pages and verifies that the two CS 521 progress records stay independent.

The materials check visits every quarter, expands the weeks and assessment panels, tests filename filtering, and compares the rendered viewer and raw paths with the Git index. It checks URL construction offline. To check the deployed page against the same revision, append its URL as an argument to either browser command.
