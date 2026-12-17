// Local POSIX subset for the Week 7 and Week 8 shell exercises.
#ifndef COURSE_CSAPP_H
#define COURSE_CSAPP_H
#include <fcntl.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/stat.h>
#include <sys/wait.h>
#include <unistd.h>

#define MAXLINE 8192
extern char **environ;

static inline void unix_error(const char *message)
{
    perror(message);
    exit(EXIT_FAILURE);
}

static inline pid_t Fork(void)
{
    pid_t pid = fork();
    if (pid == -1) unix_error("fork");
    return pid;
}

static inline char *Fgets(char *s, int length, FILE *stream)
{
    char *result = fgets(s, length, stream);
    if (!result && ferror(stream)) unix_error("fgets");
    return result;
}
#endif
