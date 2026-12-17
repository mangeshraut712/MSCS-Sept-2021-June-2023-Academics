/* $begin shellmain */
#include "csapp.h"
#include "shell_args.h"
#include <unistd.h>

#define MAXARGS   128

/* function prototypes */
void eval(char*cmdline);
int parseline(char *buf, char **argv);
int builtin_command(char **argv);

int main()
{
    char cmdline[MAXLINE]; /* command line */
    
    while (1) {
        /* read */
        printf(" > ");
        if (!Fgets(cmdline, MAXLINE, stdin))
            return 0;
        /* evaluate */
        eval(cmdline);
    }
}
/* $end shellmain */

/* $begin eval */
/* eval - evaluate a command line */
void eval(char *cmdline)
{
    char *argv[MAXARGS]; /* argv for execve() */
    char *argv2[MAXARGS]; /* argv2 for execve() */
    char buf[MAXLINE];   /* holds modified command line */
    int bg;              /* should the job run in bg or fg? */
    pid_t pid, chpid;           /* process id */
    int fd0,fd1,temp, p;
    const char *input, *output;
    int fdpipe[2];
    strcpy(buf, cmdline);
    bg = parseline(buf, argv);
    if (argv[0] == NULL)
        return;   /* ignore empty lines */
    
    p = split_command(argv, argv2, &input, &output);
    if (p < 0) return;

    if (!builtin_command(argv))
    {
        if(!p)
        {
            pid= fork();
            //if '<' char was found in string inputted by user
            if(pid == 0)
            {
                if(*input)
                {
                    // fdo is file-descriptor
                    fd0 = open(input, O_RDONLY);
                    if (fd0 < 0) { perror(input); _exit(1); }
                    // dup2() copies content of fdo in input of preceeding file
                    dup2(fd0, 0); // STDIN_FILENO here can be replaced by 0
                    close(fd0); // necessary
                }
                
                //if '>' char was found in string inputted by user
                if (*output)
                {
                    fd1 = open(output , O_CREAT|O_TRUNC|O_WRONLY, 0600);
                    if (fd1 < 0) { perror(output); _exit(1); }
                    dup2(fd1, 1); // 1 here can be replaced by STDOUT_FILENO
                    close(fd1);
                }
                if(execve(argv[0],argv,environ) < 0){
                    perror(argv[0]);
                    _exit(127);
                }
            }
        }
        else
        {
            pipe(fdpipe);
            pid = fork();
            if(pid == 0)
            {
                if(*input)
                {
                    // fdo is file-descriptor
                    fd0 = open(input, O_RDONLY);
                    if (fd0 < 0) { perror(input); _exit(1); }
                    // dup2() copies content of fdo in input of preceeding file
                    dup2(fd0, 0); // STDIN_FILENO here can be replaced by 0
                    close(fd0); // necessary
                }
                dup2(fdpipe[1],1);
                close(fdpipe[0]);
                if (execve (argv[0], argv, environ) < 0)
                {
                    perror(argv[0]);
                    _exit(127);
                }
            }
            else
            {
                printf ("started %6d: ", pid) ;
                for(temp = 0;argv[temp];temp++)
                    printf(" %s" , argv[temp]);
                printf("\n");
                chpid = fork();
                if(chpid == 0)
                {
                    if (*output)
                    {
                        fd1 = open(output , O_CREAT|O_TRUNC|O_WRONLY, 0600);
                        if (fd1 < 0) { perror(output); _exit(1); }
                        dup2(fd1, 1); // 1 here can be replaced by STDOUT_FILENO
                        close(fd1);
                    }
                    dup2(fdpipe[0],0);
                    close(fdpipe[1]);
                    if(execve(argv2[0],argv2,environ) < 0)
                    {
                        perror(argv2[0]);
                        _exit(127);
                    }
                }
                else
                {
                    printf ("started %6d: ", chpid) ;
                    for(temp = 0; argv2[temp];temp++)
                        printf(" %s" , argv2[temp]);
                    printf("\n");
                    close(fdpipe[0]);
                    close(fdpipe[1]);
                }
            }
        }
        
        /* parent waits for foreground job to terminate */
        if(!bg)
        {
            int status;
            if(waitpid(pid, &status, 0) < 0)
                unix_error("waitfg: waitpid error");
            if(p)
            {
                if(waitpid(chpid,&status,0) < 0)
                    unix_error("waitfg: waitpid error");
            }
        }
        else
        {
            printf("%d %s", pid, cmdline);
            if (p)
                printf ("%d %s", chpid, cmdline) ;
        }
    }
    return;
}


/* if first arg is a builtin command, run it and return true */
int builtin_command(char **argv)
{
    if (!strcmp(argv[0], "quit")) /* quit command */
        exit(0);
    if (!strcmp(argv[0], "&"))    /* ignore singleton & */
        return 1;
    return 0;                     /* not a builtin command */
}
/* $end eval */

/* $begin parseline */
/* parseline - parse the command line and build the argv array */
int parseline(char *buf, char **argv)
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
/* $end parseline */
