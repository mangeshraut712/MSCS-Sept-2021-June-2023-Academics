#include <arpa/inet.h>
#include <pthread.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

typedef struct {
    int sock;
    const char *name;
} Client;

static void *receive_messages(void *arg)
{
    Client *client = arg;
    char buf[1024];
    ssize_t n;
    while ((n = recv(client->sock, buf, sizeof buf, 0)) > 0) {
        printf("%s>", client->name);
        fwrite(buf, 1, (size_t)n, stdout);
        putchar('\n');
        fflush(stdout);
    }
    if (n < 0) perror("recv");
    return NULL;
}

static int send_all(int sock, const char *text)
{
    size_t remaining = strlen(text);
    while (remaining) {
        ssize_t sent = send(sock, text, remaining, 0);
        if (sent <= 0) return -1;
        text += sent;
        remaining -= (size_t)sent;
    }
    return 0;
}

int main(int argc, char **argv)
{
    if (argc != 2 || !argv[1][0] || strlen(argv[1]) > 15) {
        fprintf(stderr, "Usage: %s name\n", argv[0]);
        return EXIT_FAILURE;
    }
    struct sockaddr_in server = {0};
    server.sin_family = AF_INET;
#ifndef CHAT_PORT
#define CHAT_PORT 2020
#endif
    server.sin_port = htons(CHAT_PORT);
    server.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    int sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock < 0) {
        perror("socket");
        return EXIT_FAILURE;
    }
    if (connect(sock, (struct sockaddr *)&server, sizeof server) < 0) {
        perror("connect");
        close(sock);
        return EXIT_FAILURE;
    }
    signal(SIGPIPE, SIG_IGN);
    Client client = {sock, argv[1]};
    pthread_t receiver;
    if (pthread_create(&receiver, NULL, receive_messages, &client) != 0) {
        close(sock);
        return EXIT_FAILURE;
    }

    char buf[1024];
    int status = send_all(sock, client.name);
    while (status == 0 && fgets(buf, sizeof buf, stdin))
        status = send_all(sock, buf);
    if (status < 0) perror("send");
    shutdown(sock, SHUT_RDWR);
    pthread_join(receiver, NULL);
    close(sock);
    return status < 0 ? EXIT_FAILURE : EXIT_SUCCESS;
}
