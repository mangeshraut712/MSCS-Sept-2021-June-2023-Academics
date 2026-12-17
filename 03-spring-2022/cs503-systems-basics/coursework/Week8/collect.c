// Extract from the Week 8 shell with a standalone test driver.
#include "../Week7/shell_args.h"
#include <signal.h>
#include <sys/wait.h>
#include <unistd.h>

// Defer collection to the prompt so foreground waitpid owns its children.
static volatile sig_atomic_t child_changed;

static void child_handler(int sig)
{
    (void)sig;
    child_changed = 1;
}

static void collect_background(void)
{
    int status;
    pid_t pid;
    child_changed = 0;
    while ((pid = waitpid(-1, &status, WNOHANG)) > 0) {
        if (WIFEXITED(status))
            printf("%d Exited child status [%d]\n", pid, WEXITSTATUS(status));
        else if (WIFSIGNALED(status))
            printf("%d terminated by signal %d\n", pid, WTERMSIG(status));
    }
}

int main(void)
{
    char *left[] = {"count", "<", "input", "|", "format", ">", "result", NULL};
    char *right[8];
    const char *input, *output;
    if (split_command(left, right, &input, &output) != 1 ||
        strcmp(left[0], "count") || left[1] || strcmp(right[0], "format") ||
        right[1] || strcmp(input, "input") || strcmp(output, "result")) return 1;
    char *invalid[] = {"count", ">", "result", "|", "format", NULL};
    if (split_command(invalid, right, &input, &output) != -1) return 1;

    sigset_t blocked, old;
    sigemptyset(&blocked);
    sigaddset(&blocked, SIGCHLD);
    if (sigprocmask(SIG_BLOCK, &blocked, &old) ||
        signal(SIGCHLD, child_handler) == SIG_ERR) return 1;
    pid_t child = fork();
    if (child < 0) return 1;
    if (!child) _exit(7);
    sigdelset(&old, SIGCHLD);
    while (!child_changed) sigsuspend(&old);
    collect_background();
    return child_changed != 0;
}
