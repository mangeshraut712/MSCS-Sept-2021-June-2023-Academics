#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

printf '\n[1/4] Compile Swing module with strict lint...\n'
pushd "$ROOT_DIR/Crime-Investigation-System" >/dev/null
find src -name '*.java' -print0 | xargs -0 javac -Xlint:all -cp '../Jar File/mysql-connector-java-8.0.11.jar' -d /tmp/cis-build
popd >/dev/null

printf '\n[2/4] Compile network module with strict lint...\n'
pushd "$ROOT_DIR/client-network-project" >/dev/null
javac -Xlint:all -d /tmp/network-build Server/*.java Client/*.java

printf '\n[3/4] Run network pipeline self-test...\n'
java -ea -cp /tmp/network-build ServerPipelineSelfTest

printf '\n[4/4] Run network client/server smoke test...\n'
PORT=12348
java -cp /tmp/network-build Server --port=${PORT} > /tmp/cis-server-smoke.log 2>&1 &
SERVER_PID=$!
cleanup() {
  kill "$SERVER_PID" >/dev/null 2>&1 || true
}
trap cleanup EXIT
sleep 1
printf 'local verify smoke\nexit\n' | java -cp /tmp/network-build Client --port=${PORT} > /tmp/cis-client-smoke.log 2>&1
grep -q 'Processed output from server' /tmp/cis-client-smoke.log
grep -q 'smoke local verify' /tmp/cis-client-smoke.log
popd >/dev/null

printf '\nALL_CHECKS_PASSED\n'
