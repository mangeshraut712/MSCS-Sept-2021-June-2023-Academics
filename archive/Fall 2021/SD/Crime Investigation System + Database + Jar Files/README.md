# Crime Investigation System Suite

A Java public-safety portfolio suite with two modules:
- `Crime-Investigation-System`: desktop crime-record management app (Java Swing + JDBC + MySQL)
- `client-network-project`: socket-based client/server text-processing module

## What This Project Is About

The suite models core law-enforcement record workflows:
- station and officer login
- FIR creation and search
- case creation and search
- criminal record creation and search (with image handling)
- printable report flows for FIR/case/criminal records

## Speciality

- End-to-end desktop workflow from authentication to investigation records.
- Real JDBC-backed CRUD paths with a practical MySQL schema.
- Separate networking module for distributed-systems fundamentals in the same repository.
- Built for portfolio demonstration plus incremental modernization.

## Why It Matters

- Demonstrates complete lifecycle handling, not isolated forms.
- Useful foundation for e-governance/public-safety prototypes.
- Shows full-stack Java fundamentals: Swing UI, JDBC, SQL design, and sockets.

## Repository Structure

- `Crime-Investigation-System/` Swing source + Eclipse metadata
- `Crime-Investigation-System/src/assets/` UI image assets
- `Database/crimeinvestigations.sql` MySQL schema + seed data
- `Jar File/mysql-connector-java-8.0.11.jar` JDBC connector
- `client-network-project/Client` client source
- `client-network-project/Server` server source
- `scripts/verify.sh` one-command local quality gate

## Prerequisites

- JDK 21+
- MySQL 8+

## Database Setup

1. Import `Database/crimeinvestigations.sql`.
2. Optional environment overrides:
   - `CRIME_DB_URL`
   - `CRIME_DB_USER`
   - `CRIME_DB_PASS`

Default fallback values used by the app:
- URL: `jdbc:mysql://localhost:3306/crimeinvestigations?useSSL=false`
- user: `root`
- Set `CRIME_DB_PASS` in your environment. The public copy omits the old password.

## Run: Crime Investigation Swing App

```bash
cd "Crime-Investigation-System"
find src -name '*.java' -print0 | xargs -0 javac -cp '../Jar File/mysql-connector-java-8.0.11.jar' -d bin
cp -R src/assets bin/
java -cp 'bin:../Jar File/mysql-connector-java-8.0.11.jar' UI.StationLogin
```

## Run: Client/Server Module

```bash
cd "client-network-project"
javac -d bin Server/*.java Client/*.java
java -cp bin Server --port=12345
# in another terminal
java -cp bin Client --port=12345
```

## Quality Verification

Run all local gates (strict lint build + network self-test + smoke test):

```bash
./scripts/verify.sh
```

CI runs equivalent checks in `.github/workflows/java-ci.yml`.

## GitHub Readiness

This repository includes:
- `LICENSE`
- `CONTRIBUTING.md`
- `SECURITY.md`
- issue templates + PR template in `.github/`
- CI workflow in `.github/workflows/java-ci.yml`
- repo naming/description/tags guidance in `GITHUB_REPO_SETUP.md`

## Validation

Latest verification summary: `VALIDATION_2026.md`.
