# Database-backed Swing check

From the SD directory in a macOS graphical session, run

```sh
python3 swing-check/verify.py
```

Use a normal user account with Python 3, a JDK including javac and the mysql and mysqld commands on PATH. The verified combination was Temurin 21.0.6, MySQL 26.10.0 and the bundled Connector/J 8.0.11. No running database or existing account is needed.

[verify.py](verify.py) compiles the newer Crime Investigation System checkout (tested at e25dd51) into a temporary directory. It checks the archived SQL file's digest, imports it into a fresh socket-only MySQL instance and replaces both demo passwords in the temporary copy. It restarts this database on a temporary loopback port and grants the test user only SELECT, INSERT and DELETE. The server stops and its data directory is removed after the run.

[SwingCheck.java](SwingCheck.java) drives the application's Swing components on the event dispatch thread. It restricts JDBC to the test URL and checks persisted changes through a second connection. The run covers both original logins with temporary passwords, registration, duplicate handling, new officer login, validation errors, FIR searches by ID and ACT, case and criminal reports, image selection and display, deletion, missing records and logout.

The dump has one station and one officer. Its FIR, case and criminal tables are empty, so the test creates fictional records and uses the included fir.jpg asset. No personal case records were added to the archive. In the original versions, deleting the criminal row leaves its JPEG in the application's criminals directory until test cleanup. A normal installation would retain that file. The check does not exercise printing or physical mouse and keyboard input.

## Older checkout

The original checkout at 1342122 passed login, registration and ID-based report operations with its JDBC connection redirected to the same disposable test setup. The ACT search control had no entries or click handler. Calling getProfileName for the new officer failed because the query selected name from police_station.

Run `python3 swing-check/verify.py --legacy` from SD with the patch utility on PATH to reproduce the corrected run. [legacy.patch](legacy.patch) populates the ACT selector from the entry form, opens the first matching FIR and queries police_officer for the profile. The runner applies it to temporary source copies, redirects the older hardcoded JDBC connection to the test server and uses the older bin images. Neither Git checkout changes.

Both runs passed registration, login, report creation, ID searches, empty and unmatched ACT selections, a matching ACT search, image dimensions, deletion, logout and the officer profile check. The empty FIR and missing image validation checks run only on the newer UI. Both archived versions retained the JPEG after deletion in baseline runs. Both test builds now apply [photo.patch](photo.patch) to temporary sources. The legacy patch also checks the affected row count. The checks confirm removal of the selected JPEG, preservation of a neighboring file and rejection of a repeated delete. A missing photo is tolerated. A filesystem error after a successful database deletion triggers a warning because the two operations are not atomic.
