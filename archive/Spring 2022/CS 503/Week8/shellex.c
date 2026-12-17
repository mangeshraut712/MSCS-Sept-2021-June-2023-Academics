#include "csapp.h"
#include "shell_args.h"
#include <unistd.h>

#define MAXARGS 128

/* function prototypes */
void eval (char * cmdline) ;
int parseline (char * buf, char * * argv) ;
int builtin_command (char * * argv) ;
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

int main () 
{
    char cmdline[MAXLINE];  /* command line */
    signal(SIGCHLD, child_handler);
    while (1)
    {
        if (child_changed) collect_background();
        /* read */
        printf (" > ") ;
        if (!Fgets(cmdline, MAXLINE, stdin))
            return 0;
        /* evaluate */
        eval (cmdline) ;
    }
}

/* eval  -  evaluate a command line */
void eval (char * cmdline) 
{
    char *argv[MAXARGS];  /* argv for execve ()  */
    char *argvtemp[MAXARGS];  /* argv for execve ()  */
    char buf[MAXLINE];  /* holds modified command line */
    const char *inputfilename, *outputfilename;

    int HavePipe, i, bg;  /* should the job run in bg or fg? */
    int fdin, fdout;
    int pfds[2];
    
    pid_t pid, pid2;  /* process id */
    
    strcpy (buf, cmdline) ;
    bg = parseline (buf, argv) ;
    if (argv[0] == NULL) return;  /* ignore empty lines */
    
    HavePipe = split_command(argv, argvtemp, &inputfilename, &outputfilename);
    if (HavePipe < 0) return;

    if (!builtin_command (argv) )
    {
        if (!HavePipe)
        {
            pid = fork ();
            if (pid == 0)
            {   /* child runs user job */
                if (*inputfilename)
                {
                    fdin = open(inputfilename,O_RDONLY);
                    if (fdin < 0) { perror(inputfilename); _exit(1); }
                    dup2(fdin,0);
                    close(fdin);
                }
                if (*outputfilename)
                {
                    fdout = open(outputfilename,O_CREAT|O_TRUNC|O_WRONLY, S_IRUSR|S_IWUSR);
                    if (fdout < 0) { perror(outputfilename); _exit(1); }
                    dup2(fdout,1);
                    close(fdout);
                }
                if (execve (argv[0], argv, environ) < 0)
                {
                    perror(argv[0]);
                    _exit(127);
                }
            }
            else
                printf ("started %d %s", pid, cmdline) ;
        }
        else /* I have pipe */
        { /* parent */
            pipe(pfds);
            pid = fork ();
            if (pid == 0)
            {
                /* child 1 runs command 1 */
                if (*inputfilename)
                {
                    fdin = open(inputfilename,O_RDONLY);
                    if (fdin < 0) { perror(inputfilename); _exit(1); }
                    dup2(fdin,0);
                    close(fdin);
                }
                dup2(pfds[1],1);   /* make stdout same as pfds[1] */
                close(pfds[0]); /* we don't need this */
                if (execve (argv[0], argv, environ) < 0)
                {
                    perror(argv[0]);
                    _exit(127);
                }
            }
            else
            { /* parent */
                printf ("started %6d: ", pid) ;
                for (i = 0; argv[i]; i++) printf(" %s",argv[i]); printf("\n");
                pid2 = fork ();
                if (pid2 == 0)
                {
                    /* child 2 runs command 2 */
                    if (*outputfilename)
                    {
                        fdout = open(outputfilename,O_CREAT|O_TRUNC|O_WRONLY,S_IRUSR|S_IWUSR);
                        if (fdout < 0) { perror(outputfilename); _exit(1); }
                        dup2(fdout,1);
                        close(fdout);
                    }
                    dup2(pfds[0],0);   /* make stdin same as pfds[0] */
                    close(pfds[1]); /* we don't need this */
                    if (execve (argvtemp[0], argvtemp, environ) < 0)
                    {
                        perror(argvtemp[0]);
                        _exit(127);
                    }
                }
                else
                { /* parent */
                    printf ("started %6d: ", pid2) ;
                    for (i = 0; argvtemp[i]; i++) printf(" %s",argvtemp[i]);printf("\n");
                    close(pfds[0]);
                    close(pfds[1]);
                }
            }
        }
        
        /* parent waits for foreground job to terminate */
        if (!bg)
        {
            int status;
            if (waitpid (pid, &status, 0) < 0)
                unix_error ("waitfg: waitpid error") ;
            printf ("%d exited\n", pid) ;
            if (HavePipe)
            {
                if (waitpid (pid2, &status, 0) < 0)
                    unix_error ("waitfg: waitpid error") ;
                printf ("%d exited\n", pid2) ;
            }
        }
        else
        {
            printf ("%d %s", pid, cmdline) ;
            if (HavePipe) printf ("%d %s", pid2, cmdline) ;
        }
    }
    return;
}

/* if first arg is a builtin command,  run it and return true */
int builtin_command (char * * argv) 
{
    if (!strcmp (argv[0], "quit") ) /* quit command */
        exit (0) ;
    if (!strcmp (argv[0], "&") ) /* ignore singleton & */
        return 1;
    return 0;
    /* not a builtin command */
}

/* parseline  -  parse the command line and build the argv array */
int parseline (char * buf, char * * argv) 
{
    int argc = 0;
    for (char *word = strtok(buf, " \t\r\n"); word; word = strtok(NULL, " \t\r\n")) {
        if (argc == MAXARGS - 1) {
            fprintf(stderr, "Too many arguments\n");
            argv[0] = NULL;
            return 0;
        }
        argv[argc++] = word;
    }
    int bg = argc && !strcmp(argv[argc - 1], "&");
    argv[argc - bg] = NULL;
    return bg;
}
