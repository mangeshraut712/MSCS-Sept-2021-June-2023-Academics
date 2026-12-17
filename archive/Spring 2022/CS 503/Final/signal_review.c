// New controlled experiment for Problem 1, using only this process.
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>

static void require(int ok) {
    if (!ok) {
        fputs("Signal experiment failed\n", stderr);
        exit(EXIT_FAILURE);
    }
}

int main(void) {
    sigset_t both, pending, old;
    require(sigemptyset(&both) == 0);
    require(sigaddset(&both, SIGUSR1) == 0);
    require(sigaddset(&both, SIGUSR2) == 0);
    require(sigprocmask(SIG_BLOCK, &both, &old) == 0);
    int signals[] = {SIGUSR1, SIGUSR2, SIGUSR1, SIGUSR2};
    for (int i = 0; i < 4; ++i) require(raise(signals[i]) == 0);
    require(sigpending(&pending) == 0);
    require(sigismember(&pending, SIGUSR1) && sigismember(&pending, SIGUSR2));
    int seen1 = 0, seen2 = 0;
    for (int i = 0; i < 2; ++i) {
        int received;
        require(sigwait(&both, &received) == 0);
        seen1 += received == SIGUSR1;
        seen2 += received == SIGUSR2;
    }
    require(seen1 == 1 && seen2 == 1);
    require(sigpending(&pending) == 0);
    require(!sigismember(&pending, SIGUSR1) && !sigismember(&pending, SIGUSR2));
    puts("Blocked burst: 2");
    for (int i = 0; i < 4; ++i) {
        int received;
        require(raise(signals[i]) == 0);
        require(sigwait(&both, &received) == 0 && received == signals[i]);
    }
    puts("One at a time: 4");
    require(sigprocmask(SIG_SETMASK, &old, NULL) == 0);
}
