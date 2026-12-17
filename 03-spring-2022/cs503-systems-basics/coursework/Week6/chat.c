#include <stdio.h>
#include <stdlib.h>
#include <sys/types.h>
#include <sys/stat.h>
#include <sys/wait.h>
#include <unistd.h>
#include <fcntl.h>
#include <string.h>

void runchild(int);
void runparent(int);

int
main(int argc, char *argv[])
{
	int chpid;

	if(argc != 2) {
		fprintf(stderr, "Usage: chat n\n");
		exit(1);
	}

	chpid = fork();
	if(chpid < 0) {
		perror("fork");
		exit(2);
	}
	if(chpid == 0) {
		runchild(atoi(argv[1]));
	}
	else {
		runparent(atoi(argv[1]));
	}
	exit(0);
}

static void
runcommand(char *buf, int output)
{
	char *tokens[32];
	size_t count = 0;
	for (char *word = strtok(buf + 1, " \t\r\n"); word;
	     word = strtok(NULL, " \t\r\n")) {
		if (count == 31) {
			fprintf(stderr, "Too many arguments\n");
			return;
		}
		tokens[count++] = word;
	}
	if (!count)
		return;
	tokens[count] = NULL;
	pid_t pid = fork();
	if (pid < 0) {
		perror("fork");
		return;
	}
	if (pid == 0) {
		if (dup2(output, STDOUT_FILENO) < 0) {
			perror("dup2");
			_exit(4);
		}
		execvp(tokens[0], tokens);
		perror("exec");
		_exit(4);
	}
	waitpid(pid, NULL, 0);
}

void
runparent(int which)
{
	int fdw;
	ssize_t n;
	char *buf = NULL;
	size_t capacity = 0;

	if(which == 1) {
		fdw = open("chatpipe1", O_WRONLY);
	}
	else {
		fdw = open("chatpipe2", O_WRONLY);
	}
	if(fdw < 0) {
		perror("parent open");
		exit(3);
	}

	while ((n = getline(&buf, &capacity, stdin)) > 0) {
		switch(buf[0]) {
		case '!':
			runcommand(buf, STDOUT_FILENO);
			break;
		case '>':
			runcommand(buf, fdw);
			break;
		default:
			write(fdw, buf, n);
			break;
		}
	}
	free(buf);
	close(fdw);
}

void
runchild(int which)
{
	int fdr;
	ssize_t n;
	char *buf = NULL;
	size_t capacity = 0;

	if(which == 1) {
		fdr = open("chatpipe2", O_RDONLY);
	}
	else {
		fdr = open("chatpipe1", O_RDONLY);
	}
	if(fdr < 0) {
		perror("child open");
		exit(3);
	}

	FILE *peer = fdopen(fdr, "r");
	if (!peer) {
		perror("fdopen");
		exit(3);
	}
	while ((n = getline(&buf, &capacity, peer)) > 0) {
		write(1, ">>> ", 4);
		write(1, buf, n);
	}

	free(buf);
	fclose(peer);
}
