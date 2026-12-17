#!/bin/sh
# Run only in guest-init's temporary 32-bit Linux build tree after the emu build.
set -eu
test "${ROOT:-}" = /usr/inferno
cd "$ROOT"
test -f /work/A4/kbd.c
test -f /work/A5/devskel.c
test -x Linux/386/bin/limbo

# mk, iyacc, ndate, mkext and host libraries are provided by guest-init.
for dir in utils/cc utils/8c utils/8a utils/8l utils/libmach utils/iar utils/data2s utils/ksize; do
    (cd "$dir" && mk install)
done

# The standalone kernel and emu build against different libraries. Generate
# shared headers first to avoid a parallel libkeyring/libinterp dependency race.
(cd libinterp && mk runt.h keyringif.h)
(cd os/init && mk shell.dis)
cp /work/A4/kbd.c os/pc/kbd.c
cp /work/A5/devskel.c os/port/devskel.c

# mkroot checks for these paths in the Inferno tree before embedding them.
mkdir -p chan dev env net nvfs prog tmp n/remote n/kfs
cd os/pc
# Keep upstream pcdisk intact. Start at a text shell with an embedded KFS client.
awk '
    $1 == "wminit" { $0 = "\tshell" }
    { sub("consoleprint=0", "consoleprint=1"); print }
    $1 == "cons" { print "\tskel" }
    $1 == "/n/remote" { print "\t/n/kfs" }
' pcdisk > coursework
cat >>coursework <<'ROOTFILES'
	/dis/lib/filepat.dis
	/dis/lib/env.dis
	/dis/lib/dial.dis
	/dis/dd.dis
	/dis/cmp.dis
	/dis/cp.dis
	/dis/rm.dis
	/dis/mkdir.dis
	/dis/unmount.dis
	/dis/wc.dis
	/tmp
ROOTFILES

mk CONF=coursework
grep -q '&skeldevtab' coursework.c
grep -q '"kfs.dis"' coursework.root.h
grep -q '"filepat.dis"' coursework.root.h
gzip -c icoursework > /tmp/ipcdisk.gz
test "$(wc -c </tmp/ipcdisk.gz)" -lt 1090000
sha256sum /tmp/ipcdisk.gz
