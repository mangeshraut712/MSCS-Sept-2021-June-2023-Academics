# Contributing a lab or correction

If a result surprises you, open an issue with the lab path, tool versions, smallest input that reproduces the behavior, and expected and actual results. Use invented data for a public example.

For a change, include the smallest example that fails before the fix. Run the affected lab from the root with `python3 check.py path/to/lab`. For changes to the runner, run the whole suite. Tell reviewers which environments you tested.

Keep the guide and executable example together. Explain where the example breaks down. A reader should be able to run it without a university login, paid dataset or personal information. Use only material you can share under this repository’s MIT license. Keep answer keys, personal submissions, participant details and generated build output out of commits.
