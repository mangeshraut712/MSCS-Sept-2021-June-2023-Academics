#ifndef SHELL_ARGS_H
#define SHELL_ARGS_H

#include <stdio.h>
#include <string.h>

/* Split a tokenized course command in place. Filenames borrow the line buffer.
 * A pipeline reads from the first command and writes from the second. */
static inline int split_command(char **left, char **right,
                                const char **input, const char **output)
{
    char **dest = left;
    int count = 0;
    *input = *output = "";
    for (int i = 0; left[i]; ++i) {
        char *word = left[i];
        if (!strcmp(word, "<") || !strcmp(word, ">")) {
            if (dest == right && *word == '<') goto invalid;
            const char **path = *word == '<' ? input : output;
            if (**path || !left[i+1] || strchr("<>|&", left[i+1][0]))
                goto invalid;
            *path = left[++i];
        } else if (!strcmp(word, "|")) {
            if (dest == right || !count || **output) goto invalid;
            dest[count] = NULL;
            dest = right;
            count = 0;
        } else {
            if (strchr("<>|&", word[0])) goto invalid;
            dest[count++] = word;
        }
    }
    if (!count) goto invalid;
    dest[count] = NULL;
    return dest == right;

invalid:
    fputs("Expected a command with optional redirection and one pipe\n", stderr);
    return -1;
}
#endif
