# Report a sensitive problem

For a credential exposure, private information, or a security problem in the code, use [GitHub’s private reporting form](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/security/advisories/new). Include the affected path, revision or release name, a brief description of the impact and a safe way to identify the problem. Omit actual secrets, personal records and recordings.

For a request to correct attribution or remove material, use the contact option on the [maintainer’s profile](https://github.com/mangeshraut712). Identify the resource by its relative path and describe the requested change. Keep identifying details out of public issues.

The maintained study edition and portal are on `main`. Treat archived applications as historical coursework. Review scripts before running them, use disposable databases and keep real accounts and credentials out of experiments. Download only the course packages you need and compare their hashes with [SHA256SUMS](archive/SHA256SUMS).

## Security review guidelines

- Check that course materials exclude student IDs, grades and private submissions.
- Check that changes preserve access controls and keep each user's data isolated. For permission changes, look for tests covering both allowed and denied requests.
- Check how new inputs reach file operations, queries, rendered output, and external services. Use the project's validation and safe handling patterns.
- Keep credentials and personal data out of logs, examples, fixtures, and build artifacts. Review changes to dependencies and CI permissions for unnecessary access.
- Use synthetic data for verification. If a finding involves sensitive information, describe the impact privately through the project's reporting process and omit confidential details from public comments.
