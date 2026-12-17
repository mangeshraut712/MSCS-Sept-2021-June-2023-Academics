/* CS 543 final Q4–8. Single-threaded model with a simulated register and disk.
 * No device addresses are dereferenced. Queue transitions model locked regions.
 */
#include <assert.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

enum { SECTOR = 512 };
typedef struct Req Req;
struct Req {
    int async;
    uint8_t addr[8], cmd[16];
    const void *data;
    unsigned *up; /* count wakeups in lieu of a kernel rendezvous */
    Req *next;
};
static Req *curq, *nexthd, *nexttl;
static struct { uint64_t address; Req *value; } reg = {UINT64_C(0xffffffff00000000), NULL};

static void big_endian(uint8_t *out, size_t width, uint64_t number) {
    while (width) {
        out[--width] = (uint8_t)number;
        number >>= 8;
    }
}

static void start_if_idle(void) {
    if (curq || !nexthd) return;
    curq = nexthd;
    nexthd = nexttl = NULL;
    reg.value = curq;
}

/* Caller retains the request, signal and buffer until completion. */
static int enqueue_write(Req *r, const void *data, uint64_t n, uint64_t off,
                         unsigned *signal) {
    if (!r || !signal || !data || !n || n % SECTOR || off % SECTOR ||
        n/SECTOR > UINT32_MAX || off > UINT64_MAX-n) return 0;
    *r = (Req){.data = data, .up = signal};
    big_endian(r->addr, 8, UINT64_C(0x100000000));
    r->cmd[0] = 0x31;
    big_endian(r->cmd+4, 4, n/SECTOR);
    big_endian(r->cmd+8, 8, off/SECTOR);
    if (nexttl) nexttl->next = r;
    else nexthd = r;
    nexttl = r;
    start_if_idle();
    return 1;
}

static void interrupt(void) {
    Req *done = curq;
    reg.value = curq = NULL;
    start_if_idle();
    while (done) {
        Req *next = done->next; /* waiter may reclaim its request on wakeup */
        if (!done->async) ++*done->up;
        done = next;
    }
}

/* Serialize the whole operation against other writers of the same sectors. */
static int patch(uint8_t *disk, size_t capacity, size_t off,
                 const uint8_t *src, size_t n) {
    if (capacity % SECTOR || off > capacity || n > capacity-off) return 0;
    while (n) {
        uint8_t block[SECTOR];
        size_t skip = off % SECTOR, base = off - skip;
        size_t take = n < SECTOR-skip ? n : SECTOR-skip;
        if (take != SECTOR) memcpy(block, disk+base, SECTOR);
        memcpy(block+skip, src, take);
        memcpy(disk+base, block, SECTOR);
        off += take;
        src += take;
        n -= take;
    }
    return 1;
}

int main(void) {
    Req a,b,c,d;
    unsigned wakes[4] = {0};
    uint8_t data[2048], disk[2048], expected[2048];
    /* Vary the bytes across sector boundaries so repeating a sector fails. */
    for (size_t i = 0; i < sizeof data; ++i)
        data[i] = (uint8_t)(i + i / SECTOR);
    assert(!enqueue_write(&a,data,0,0,wakes));
    assert(!enqueue_write(&a,data,512,UINT64_MAX-511,wakes));
    assert(!enqueue_write(&a,data,513,0,wakes));
    assert(!enqueue_write(&a,data,512,1,wakes));
    assert(!enqueue_write(&a,data,UINT64_C(1)<<41,0,wakes));
    assert(!curq && !nexthd && !nexttl);
    assert(enqueue_write(&a,data,1024,1536,wakes));
    const uint8_t cmd[] = {0x31,0,0,0,0,0,0,2,0,0,0,0,0,0,0,3};
    const uint8_t address[] = {0,0,0,1,0,0,0,0};
    assert(!memcmp(a.cmd,cmd,16) && !memcmp(a.addr,address,8));
    assert(enqueue_write(&b,data,512,0,wakes+1));
    assert(enqueue_write(&c,data,512,512,wakes+2));
    c.async = 1; /* async lifetime is managed separately by the exercise */
    assert(enqueue_write(&d,data,512,1024,wakes+3));
    assert(reg.value == &a && !a.next && nexthd == &b && nexttl == &d);
    interrupt();
    assert(wakes[0] == 1 && !wakes[1] && reg.value == &b && b.next == &c &&
           c.next == &d && !nexttl && !nexthd);
    interrupt();
    interrupt();
    assert(!curq && !reg.value && wakes[1] == 1 && !wakes[2] && wakes[3] == 1);
    const size_t lengths[] = {0,1,2,511,512,513,1024,1025,2048};
    for (size_t i=0; i<=sizeof disk; ++i) {
        for (size_t j=0; j<sizeof lengths/sizeof *lengths; ++j) {
            memset(disk, 0x17, sizeof disk);
            memcpy(expected,disk,sizeof disk);
            size_t n = lengths[j];
            int valid = n <= sizeof disk-i;
            if (valid) memcpy(expected+i,data,n);
            assert(patch(disk,sizeof disk,i,data,n) == valid);
            assert(!memcmp(disk,expected,sizeof disk));
        }
    }
    puts("Queue, packet, wakeup and 18441 byte-range cases passed");
}
