/* Supplemental helpers for replaying CS 521 Final Q3(a) with valid inputs. */
#ifndef CS521_MAT_H
#define CS521_MAT_H

#include <stdlib.h>

static void free_matrix(double **matrix, int rows) {
    for (int i = 0; i < rows; ++i)
        free(matrix[i]);
    free(matrix);
}

static double **outer_product(const double *x, int nx, const double *y, int ny) {
    double **matrix = calloc(nx, sizeof *matrix);
    if (!matrix)
        exit(EXIT_FAILURE);
    for (int i = 0; i < nx; ++i) {
        matrix[i] = calloc(ny, sizeof *matrix[i]);
        if (!matrix[i]) {
            free_matrix(matrix, i);
            exit(EXIT_FAILURE);
        }
        for (int j = 0; j < ny; ++j)
            matrix[i][j] = x[i] * y[j];
    }
    return matrix;
}

#endif
