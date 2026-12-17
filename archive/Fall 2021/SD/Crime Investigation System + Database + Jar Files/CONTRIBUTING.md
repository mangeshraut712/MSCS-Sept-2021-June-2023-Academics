# Contributing Guide

Thanks for contributing.

## Development Setup

1. Install JDK 21+.
2. Install MySQL 8+ and import `Database/crimeinvestigations.sql`.
3. Compile local modules:

```bash
# Swing + DB app
cd Crime-Investigation-System
javac -cp '../Jar File/mysql-connector-java-8.0.11.jar' -d bin $(find src -name '*.java')
cp -R src/assets bin/

# Network module
cd ../client-network-project
javac -d bin Server/*.java Client/*.java
```

## Pull Request Rules

- Keep changes focused and small.
- Include validation steps in PR description.
- Do not commit generated `.class` files.
- Update `README.md` when behavior or setup changes.

## Commit Style

Use clear, imperative commit messages.

Examples:
- `Fix FIR search null handling`
- `Add CI build workflow for both modules`
