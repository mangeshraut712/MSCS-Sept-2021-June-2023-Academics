#include "u.h"
#include "../port/lib.h"
#include "mem.h"
#include "dat.h"
#include "kernel.h"
#include "fns.h"
#include "../port/error.h"

enum {
    Qdir,
    Qdata,
    Qctl,
};

Dirtab skeltab[] =
{
    ".", {Qdir, 0, QTDIR}, 0, 0555,
    "skeldata", {Qdata}, 0, 0666,
    "skelctl", {Qctl}, 0, 0666,
};

enum {
  Qbind
};

Cmdtab progcmd[] = {
    Qbind, "bind", 3,
};

/* One reference belongs to the current binding. Each in-flight operation
 * pins its own pair so rebinds cannot change paths halfway through I/O.
 * Never hold a spin lock across a filesystem call. */
typedef struct Mirror Mirror;
struct Mirror {
	int refs;
	char *first;
	char *second;
};

static Lock mirrorlock;
static Mirror *currentmirror;

static Mirror*
getmirror(void)
{
	Mirror *m;

	lock(&mirrorlock);
	m = currentmirror;
	if(m != nil)
		m->refs++;
	unlock(&mirrorlock);
	return m;
}

static void
putmirror(Mirror *m)
{
	int last;

	if(m == nil)
		return;
	lock(&mirrorlock);
	last = --m->refs == 0;
	unlock(&mirrorlock);
	if(last)
		free(m);
}

static void
bindmirror(char *a, char *b)
{
	Mirror *m, *old;
	int len;

	if(*a == 0 || *b == 0 || strcmp(a, b) == 0)
		error("need two distinct mirror paths");
	len = strlen(a) + 1;
	m = malloc(sizeof(Mirror) + len + strlen(b) + 1);
	if(m == nil)
		error("cannot allocate mirror paths");
	m->refs = 1;
	m->first = (char*)(m+1);
	m->second = m->first + len;
	strcpy(m->first, a);
	strcpy(m->second, b);
	lock(&mirrorlock);
	old = currentmirror;
	currentmirror = m;
	skeltab[Qdata].length = 0;
	unlock(&mirrorlock);
	putmirror(old);
}

static Chan*
skelattach(char *spec)
{
    return devattach('K', spec);
}

static Walkqid*
skelwalk(Chan *c, Chan *nc, char **name, int nname)
{
    return devwalk(c, nc, name, nname, skeltab, nelem(skeltab), devgen);
}

static int
skelstat(Chan *c, uchar *db, int n)
{
    return devstat(c, db, n, skeltab, nelem(skeltab), devgen);
}

static Chan*
skelopen(Chan *c, int omode)
{
    return devopen(c, omode, skeltab, nelem(skeltab), devgen);
}

static void
skelclose(Chan *c)
{
    USED(c);
}

static long
readcopy(char *path, void *va, long count, vlong offset)
{
	int fd;
	long n;

	fd = kopen(path, OREAD);
	if(fd < 0)
		return -1;
	n = kpread(fd, va, count, offset);
	kclose(fd);
	return n;
}

static long
skelread(Chan *c, void *va, long count, vlong offset)
{
	long n;
	Mirror *m;

	if(c->qid.type & QTDIR)
		return devdirread(c, va, count, skeltab, nelem(skeltab), devgen);
	if(c->qid.path == Qctl)
		return readstr(offset, va, count, "Skelctl");
	if(c->qid.path != Qdata)
		return 0;
	m = getmirror();
	if(m == nil)
		error("bind two disks before reading");
	n = readcopy(m->first, va, count, offset);
	if(n < 0)
		n = readcopy(m->second, va, count, offset);
	putmirror(m);
	if(n < 0)
		error("both mirror reads failed");
	return n;
}

static long
skelwrite(Chan *c, void *va, long count, vlong offset)
{
	Cmdbuf *cb;
	Mirror *m;
	int fd1, fd2;
	vlong size;
	long n;

	if(c->qid.path == Qctl){
		cb = parsecmd(va, count);
		if(waserror()){
			free(cb);
			nexterror();
		}
		lookupcmd(cb, progcmd, nelem(progcmd));
		bindmirror(cb->f[1], cb->f[2]);
		poperror();
		free(cb);
		return count;
	}
	m = getmirror();
	if(m == nil)
		error("bind two disks before writing");

	if(waserror()){
		putmirror(m);
		nexterror();
	}
	fd1 = kopen(m->first, ORDWR);
	if(fd1 < 0)
		error("cannot open first mirror");
	fd2 = kopen(m->second, ORDWR);
	if(fd2 < 0){
		kclose(fd1);
		error("cannot open second mirror");
	}
	size = kseek(fd1, 0, 2);
	if(size < 0 || size != kseek(fd2, 0, 2)){
		kclose(fd1);
		kclose(fd2);
		error("mirror sizes unavailable or unequal");
	}
	n = kpwrite(fd1, va, count, offset);
	if(n == count)
		n = kpwrite(fd2, va, count, offset);
	kclose(fd1);
	kclose(fd2);
	if(n != count)
		error("incomplete mirror write");
	lock(&mirrorlock);
	if(currentmirror == m)
		skeltab[Qdata].length = offset+n > size ? offset+n : size;
	unlock(&mirrorlock);
	poperror();
	putmirror(m);
	return n;
}

Dev skeldevtab = {
    'K',
    "skel",
    devreset,
    devinit,
    devshutdown,
    skelattach,
    skelwalk,
    skelstat,
    skelopen,
    devcreate,
    skelclose,
    skelread,
    devbread,
    skelwrite,
    devbwrite,
    devremove,
    devwstat,
};

