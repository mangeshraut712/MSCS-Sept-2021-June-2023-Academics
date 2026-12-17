// New Week 0/1 practice alongside Week 2's MIPS examples.
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    int64_t n;
    if (scanf("%" SCNd64, &n) != 1 || n > 65535) return 1;
    int32_t total = 0;
    for (int32_t i = 1; i <= n; ++i) total += i;
    printf("%" PRId32 "\n", total);
    return 0;
}
