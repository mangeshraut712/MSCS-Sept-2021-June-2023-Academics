#include <dirent.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

static int print_file(const char *filename)
{
    FILE *file = fopen(filename, "r");
    if (!file) {
        perror(filename);
        return EXIT_FAILURE;
    }

    int c;
    while ((c = fgetc(file)) != EOF) {
        if (putchar(c) == EOF) {
            perror("stdout");
            fclose(file);
            return EXIT_FAILURE;
        }
    }
    int failed = ferror(file);
    if (failed)
        perror(filename);
    fclose(file);
    return failed ? EXIT_FAILURE : EXIT_SUCCESS;
}

int main(int argc, char *argv[])
{
    char path[4096];
    if (getcwd(path, sizeof path))
        printf("directory path: %s\n", path);
    else
        perror("getcwd");

    if (argc != 2) {
        fprintf(stderr, "usage: %s filename\n", argv[0]);
        return EXIT_FAILURE;
    }
    int status = print_file(argv[1]);

    DIR *d = opendir(".");
    if (d) {
        struct dirent *entry;
        while ((entry = readdir(d)) != NULL) {
            const char *extension = strrchr(entry->d_name, '.');
            if (extension && strcmp(extension, ".txt") == 0)
                puts(entry->d_name);
        }
        closedir(d);
    } else {
        perror("opendir");
        status = EXIT_FAILURE;
    }

    printf("Enter the filename to open \n");
    fflush(stdout);
    char filename[4096];
    if (!fgets(filename, sizeof filename, stdin))
        return EXIT_FAILURE;
    size_t length = strcspn(filename, "\r\n");
    if (length == sizeof filename - 1 && !feof(stdin)) {
        fprintf(stderr, "Filename too long\n");
        return EXIT_FAILURE;
    }
    filename[length] = '\0';
    if (print_file(filename) != EXIT_SUCCESS)
        return EXIT_FAILURE;
    return status;
}
