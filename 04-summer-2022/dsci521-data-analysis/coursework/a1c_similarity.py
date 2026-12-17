"""Module 1C · Adapted from working notebook cells [12, 14, 17] (zero-based)."""
import numpy as np


def sim(u, v):
    denominator = np.linalg.norm(u) * np.linalg.norm(v)
    return np.dot(u, v) / denominator if denominator else 0.0


def term_sims(i, TDM):
    sim_values = [sim(TDM[i,], TDM[x,]) for x in range(TDM.shape[0]) if x != i]
    return sim_values


def most_similar(term, terms, TDM, top=25):
    target = terms.index(term)
    others = (i for i in range(len(terms)) if i != target)
    scored = [[i, score, terms[i]] for i, score in zip(others, term_sims(target, TDM))]
    return sorted(scored, key=lambda row: -row[1])[:top]
