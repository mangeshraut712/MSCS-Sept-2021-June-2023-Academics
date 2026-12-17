"""Independent local benchmark for the separate DSCI 511 reference material."""
from collections import Counter
import json
import math
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent / 'DSCI511 - Term Project'

def load(product):
    name = product + '_FULL.json'
    raw = (ROOT / 'data' / name).read_bytes()
    with ZipFile(ROOT / 'data.zip') as archive:
        assert json.loads(raw) == json.loads(archive.read('Data/' + name))
    return json.loads(raw)['reviews']

def label(row):
    rating = row['rating']
    assert rating in (1, 2, 3, 4, 5)
    return (rating > 3) - (rating < 3)

def tokens(row):
    for word in row['review'].casefold().split():
        clean = ''.join(ch for ch in word if ch.isalpha())
        if clean:
            yield clean

def evaluate(train, test, labels):
    counts = {k: Counter() for k in labels}
    freq = Counter()
    for row in train:
        k = label(row)
        if k in labels:
            counts[k].update(tokens(row))
            freq[k] += 1
    vocab = set().union(*counts.values())
    denom = {k: sum(counts[k].values()) + len(vocab) for k in labels}
    matrix = Counter()
    for row in test:
        actual = label(row)
        if actual not in labels:
            continue
        words = [w for w in tokens(row) if w in vocab]
        def score(k):
            return math.log(freq[k]) + sum(math.log((counts[k][w]+1)/denom[k]) for w in words)
        predicted = max(labels, key=score)
        matrix[actual, predicted] += 1
    n = sum(matrix.values())
    assert n == sum(label(row) in labels for row in test)
    print('actual rows, predicted columns', labels)
    for k in labels:
        print([matrix[k,j] for j in labels])
    baseline = freq.most_common(1)[0][0]
    print(n, 'accuracy', sum(matrix[k,k] for k in labels)/n,
          'majority', sum(matrix[baseline,j] for j in labels)/n)

if __name__ == '__main__':
    train = load('B07VGRJDFY') + load('B084DDDNRP')
    test = load('B07VJRZ62R')
    ids = {r['id'] for r in train}
    print('train, held out, overlapping rows', len(train), len(test), sum(r['id'] in ids for r in test))
    for classes in [(-1, 0, 1), (-1, 1)]:
        evaluate(train, test, classes)
