"""Leakage checks from the subsequent emotion project review."""
import numpy as np


def key(text, analyze):
    # Token order is invisible to unigrams. Preserve multiplicity.
    return ' '.join(sorted(analyze(text)))


def shared_vectors(train, test):
    """Compare actual sparse feature rows after unknown test terms are dropped."""
    def signatures(matrix):
        rows = matrix.tocsr(copy=True)
        rows.sum_duplicates()
        rows.eliminate_zeros()
        rows.sort_indices()
        for start, end in zip(rows.indptr, rows.indptr[1:]):
            yield (rows.indices[start:end].tobytes(), rows.data[start:end].tobytes())

    seen = set(signatures(train))
    return np.array([row in seen for row in signatures(test)], dtype=bool)
