"""Module 1B · Adapted from working notebook cells [15, 21] (zero-based)."""
from collections import defaultdict


def index_book(paragraphs):
    document = []
    index = defaultdict(list)
    for i, paragraph in enumerate(paragraphs):
        doc = paragraph
        document.append([])
        for j, sentence in enumerate(doc):
            document[i].append([])
            for k, word in enumerate(sentence):
                document[i][j].append(word)
                loc = [i, j, k]
                index[word].append(loc)
    return (document, index)


def fast_kwic(document, index, search_terms=()):
    data = defaultdict(list)
    for term in search_terms:
        for i, j, k in index.get(term, ()):
            data[term].append([[i, j, k], document[i][j]])
    return data
