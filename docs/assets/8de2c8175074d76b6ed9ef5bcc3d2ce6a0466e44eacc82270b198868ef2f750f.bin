"""Module 4A · Adapted from working notebook cells [21, 23] (zero-based)."""
from sklearn.decomposition import PCA
import numpy as np
from sklearn.multiclass import OneVsRestClassifier
from sklearn.linear_model import LogisticRegression


def project(train_std, test_std, percentage):
    basis = PCA(n_components=0.95).fit(train_std)
    variance = np.cumsum(basis.explained_variance_ratio_)
    train_projection = basis.transform(train_std)
    test_projection = basis.transform(test_std)
    if not 0 < percentage <= 0.95:
        raise ValueError('Choose a fraction in (0, 0.95].')
    k = np.searchsorted(variance, percentage, side='right') + 1
    return (train_projection[:, :k], test_projection[:, :k])


def train_model(train_dat, train_lbl):
    binary = LogisticRegression(solver='lbfgs', max_iter=1000)
    return OneVsRestClassifier(binary).fit(train_dat, train_lbl)
