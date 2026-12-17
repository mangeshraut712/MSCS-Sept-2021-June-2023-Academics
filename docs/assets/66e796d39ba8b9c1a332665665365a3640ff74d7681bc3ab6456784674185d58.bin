/* The included code comes directly from the course sources at test time. */
#include <stdlib.h>
#include <stdio.h>
#include <assert.h>
#include <string.h>
#include <pthread.h>
#define nil NULL
#include "part0.h"
typedef struct Prog Prog;
struct Prog { int flags, quanta; Prog *link; };
static void clock_check(void) {
    const char *eve = "guest";
    unsigned long kerndate = 1797501810;
    char buf[200] = {0};
#define print(...) snprintf(buf+strlen(buf),sizeof buf-strlen(buf),__VA_ARGS__)
#include "part6.h"
#undef print
    assert(!strcmp(buf, "Host owner: \"guest\"\nKernel built on: 1797501810\n"
                   "Build time in hours, minutes and seconds: 10:03:30\n"));
    puts("A1 passed owner and UTC formatting");
}

static int control(Prog *p, const char *value) {
    struct args { const char *f[2]; } args = {{"quantum", value}}, *cb = &args;
    char *b;
    unsigned long new_quanta;
#define error(code) return 0
#include "part7.h"
#undef error
    return 1;
}

static struct { Prog *runhd, *runtl; } isched;
static void tick(Prog *r) {
#include "part1.h"
}

static void scheduler(void) {
    Prog a = {Ptimesliceflag, 1, nil}, b = {0, 10, nil};
    const char *bad[] = {"0", "-1", "9001", "3x", "4294967297", ""};
    for(size_t i = 0; i < sizeof bad/sizeof bad[0]; ++i)
        assert(!control(&a, bad[i]) && a.quanta == 1);
    assert(control(&a, "9000") && a.quanta == 9000);
    assert(control(&a, "1") && a.quanta == 1);
    isched.runhd = isched.runtl = &a;
    for(int i = 1; i <= 9000; ++i) {
        a.quanta = i;
        tick(&a);
        int expected = (3*i + 1)/2;
        assert(a.quanta == (expected > 9000 ? 9000 : expected));
        assert(isched.runhd == &a && isched.runtl == &a && !a.link);
    }
    a.link = &b;
    isched.runtl = &b;
    a.quanta = 5;
    tick(&a);
    assert(a.quanta == 8 && isched.runhd == &b && isched.runtl == &a && b.link == &a && !a.link);
    tick(&a); /* no longer at the head */
    assert(a.quanta == 8 && isched.runhd == &b);
    tick(&b);
    assert(b.quanta == 10 && isched.runhd == &a && isched.runtl == &b && !b.link);
    puts("A2 passed all 9000 slice values, rotation and head changes");
}

typedef unsigned long ulong;
typedef struct Bhdr Bhdr;
struct Bhdr { int size, magic; Bhdr *parent, *left, *right, *prev, *fwd; };
typedef struct { Bhdr *root, *slabs[8]; } Pool;
#define MAGIC_F 42
#include "part2.h"
#include "part3.h"

#ifdef FULL_TREE
enum { N = 80 };
static Bhdr blocks[N];
static int active[N], seen[N];
static void visit(Bhdr *node, Bhdr *parent, int lo, int hi) {
    if(!node) return;
    assert(node->parent == parent && node->size > lo && node->size < hi);
    Bhdr *p = node;
    do {
        assert(p->size == node->size && p->magic == MAGIC_F);
        assert(p->prev->fwd == p && p->fwd->prev == p);
        assert(!seen[p-blocks]++);
        p = p->fwd;
    } while(p != node);
    visit(node->left, node, lo, node->size);
    visit(node->right, node, node->size, hi);
}

static void allocator(void) {
    Pool pool = {0};
    unsigned seed = 543;
    int sizes[] = {32,64,96,128,160,256,512,1024,2048,4096,4128};
    for(int i = 0; i < N; i++) blocks[i].size = sizes[i%11];
    for(int step = 0; step < 20000; step++) {
        seed = seed*1664525u + 1013904223u;
        int index = (seed >> 8) % N;
        if(active[index]) pooldel(&pool, &blocks[index]);
        else pooladd(&pool, &blocks[index]);
        active[index] ^= 1;
        memset(seen, 0, sizeof seen);
        visit(pool.root, nil, 0, 8192);
        assert(memcmp(active, seen, sizeof seen) == 0);
        for(int k = 0; k < 8; k++) {
            int found = 0;
            for(int j = 0; j < N; j++)
                if(active[j] && blocks[j].size == (32 << k)) found = 1;
            Bhdr *slot = pool.slabs[k];
            assert((slot != nil) == found);
            if(slot) assert(active[slot-blocks] && slot->size == (32 << k));
        }
    }
    puts("A3 passed 20000 free-tree changes with duplicate sizes and all eight cache slots");
}

#else
static void allocator(void) {
    Pool pool = {0};
    for(int n = 0; n <= 8192; n++) {
        int expected = 0;
        for(int i = 0; i < 8; i++)
            if(n == (32 << i)) expected = i+1;
        assert(slabsize(n) == expected);
        Bhdr a = {.size=n}, b = {.size=n};
        a.fwd = &b;
        b.fwd = &a;
        remember(&pool, &a);
        for(int i = 0; i < 8; i++)
            assert(pool.slabs[i] == (expected == i+1 ? &a : nil));
        discard(&pool, &a);
        b.fwd = &b;
        if(expected) assert(pool.slabs[expected-1] == &b);
        discard(&pool, &b);
        for(int i = 0; i < 8; i++) assert(pool.slabs[i] == nil);
    }
    puts("A3 passed size and duplicate cache checks for sizes 0 through 8192");
}
#endif

typedef int Rune;
enum { No=0, Ctrl=256, Shift, Latin, KF=512, Num=600, Scroll, View, Up };
#include "part5.h"
static void keyboard(void) {
    int codes[] = {30,31,32,33,21,22,23,24,25,34,35,36,37,38,48,49,50};
    for(size_t i=0; i<sizeof codes/sizeof codes[0]; ++i) {
        assert(kbtabdvorak[codes[i]] == "aoeufgcrlidhtnxbm"[i]);
        assert(kbtabdvorakshift[codes[i]] == "AOEUFGCRLIDHTNXBM"[i]);
    }
    puts("A4 passed shifted and unshifted scan codes across all three rows");
}

typedef pthread_mutex_t Lock;
#define lock(p) assert(pthread_mutex_lock(p) == 0)
#define unlock(p) assert(pthread_mutex_unlock(p) == 0)
#define error(s) do { puts(s); abort(); } while(0)
enum { Qdata };
static struct { long length; } skeltab[1];
#include "part4.h"
static void *rebind(void *arg) {
    (void)arg;
    for(int i = 0; i < 10000; ++i) {
        if(i%2) bindmirror("a1", "a2");
        else bindmirror("b1", "b2");
    }
    return nil;
}
static void *reader(void *arg) {
    (void)arg;
    for(int i = 0; i < 20000; ++i) {
        Mirror *m = getmirror();
        assert(m && m->first[0] == m->second[0]);
        assert(m->first[1] == '1' && m->second[1] == '2');
        putmirror(m);
    }
    return nil;
}
static void mirror(void) {
    pthread_t threads[4];
    assert(!pthread_mutex_init(&mirrorlock, nil));
    assert(!getmirror());
    bindmirror("a1", "a2");
    Mirror *first = getmirror();
    for(int i = 0; i < 4; i++)
        assert(!pthread_create(&threads[i], nil, i < 2 ? rebind : reader, nil));
    for(int i = 0; i < 4; i++) assert(!pthread_join(threads[i], nil));
    assert(!strcmp(first->first, "a1") && !strcmp(first->second, "a2"));
    assert(first->refs == 1 && currentmirror->refs == 1);
    putmirror(first);
    putmirror(currentmirror);
    currentmirror = nil;
    assert(!pthread_mutex_destroy(&mirrorlock));
    puts("A5 passed 20000 rebinds and 40000 path snapshots");
}
int main(void) {
    clock_check();
    scheduler();
    allocator();
    keyboard();
    mirror();
    return 0;
}
