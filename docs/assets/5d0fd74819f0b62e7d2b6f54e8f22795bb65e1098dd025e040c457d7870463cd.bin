#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>

struct file_count {
    const char *path;
    size_t bytes;
};

static void *work(void *arg)
{
    struct file_count *file = arg;
    FILE *input = fopen(file->path, "rb");
    if (!input) {
        perror(file->path);
        return NULL;
    }
    char buffer[1000];
    size_t n;
    while ((n = fread(buffer, 1, sizeof buffer, input)) != 0)
        file->bytes += n;
    int failed = ferror(input);
    if (failed) perror(file->path);
    fclose(input);
    return failed ? NULL : file;
}

int main(int argc, char **argv)
{
    if (argc != 3) {
        fprintf(stderr, "Usage: %s file1 file2\n", argv[0]);
        return EXIT_FAILURE;
    }
    struct file_count files[2] = {{argv[1], 0}, {argv[2], 0}};
    pthread_t threads[2];
    for (int i = 0; i < 2; ++i)
        if (pthread_create(&threads[i], NULL, work, &files[i]) != 0)
            return EXIT_FAILURE;

    int failed = 0;
    for (int i = 0; i < 2; ++i) {
        void *result;
        if (pthread_join(threads[i], &result) != 0 || !result) failed = 1;
    }
    if (failed) return EXIT_FAILURE;
    printf("count=%zu\n", files[0].bytes + files[1].bytes);
    return EXIT_SUCCESS;
}
