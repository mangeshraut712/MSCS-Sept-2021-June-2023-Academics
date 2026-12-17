#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

#ifndef NTHR
#define NTHR 16
#endif
#ifndef LENGTH
#define LENGTH 1024
#endif
_Static_assert(NTHR > 0 && LENGTH > 0, "Use positive dimensions");

struct AR {
    const double *array;
    int size;
    double sum;
};

static void *do_work(void *arg)
{
    struct AR *part = arg;
    part->sum = 0;
    for (int i = 0; i < part->size; ++i)
        part->sum += part->array[i];
    return NULL;
}

int main(void)
{
    double array[LENGTH];
    pthread_t id[NTHR];
    struct AR parts[NTHR];
    double sum = 0;

    printf("Creating %d number of threads...\n", NTHR);
    for (int i = 0; i < LENGTH; ++i) array[i] = i;

    // Non-overlapping slices, with any remainder included in the last slice.
    for (int i = 0; i < NTHR; ++i) {
        int start = i * LENGTH / NTHR;
        int end = (i + 1) * LENGTH / NTHR;
        parts[i] = (struct AR){array + start, end - start, 0};
        if (pthread_create(&id[i], NULL, do_work, &parts[i]) != 0)
            return EXIT_FAILURE;
    }
    for (int i = 0; i < NTHR; ++i) {
        if (pthread_join(id[i], NULL) != 0) return EXIT_FAILURE;
        sum += parts[i].sum;
    }
    printf("sum = %10.1f\n", sum);
    return EXIT_SUCCESS;
}
