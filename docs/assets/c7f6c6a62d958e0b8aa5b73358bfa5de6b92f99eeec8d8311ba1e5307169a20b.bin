"""Compare full-label tweet classifiers with and without shared text across folds."""
from pathlib import Path
import json
import warnings

import numpy as np
import pandas as pd
from sklearn.exceptions import ConvergenceWarning
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, f1_score
from sklearn.model_selection import StratifiedGroupKFold, train_test_split
from sklearn.naive_bayes import MultinomialNB
from threadpoolctl import threadpool_limits

from emotion_cleaner import cleanText

ROOT = Path(__file__).resolve().parent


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


def evaluate(texts, labels, keys, train, test, grouped):
    assert sorted(np.concatenate((train, test))) == list(range(len(texts)))
    assert set(labels[train]) == set(labels[test]) == set(labels)
    overlap = texts[test].isin(set(texts[train])).sum()
    bag_overlap = keys[test].isin(set(keys[train])).sum()
    if grouped:
        assert overlap == bag_overlap == 0
    vectorizer = CountVectorizer()
    X = vectorizer.fit_transform(texts[train])
    Y = vectorizer.transform(texts[test])
    assert set(vectorizer.vocabulary_) == set(' '.join(keys[train]).split())
    shared = shared_vectors(X, Y)
    # Independently reconstruct each test vector as a bag of known words.
    vocabulary = vectorizer.vocabulary_
    projected = keys[test].map(lambda bag: ' '.join(w for w in bag.split() if w in vocabulary))
    assert np.array_equal(shared, projected.isin(set(keys[train])))
    print("Shared model vectors", shared.sum(), "including empty", (shared & projected.eq("")).sum())
    predictions = {'majority': np.repeat(labels[train].mode().iloc[0], len(test))}
    for name, model in [('NB', MultinomialNB()),
                        ('LR', LogisticRegression(max_iter=1000)),
                        ('balanced LR', LogisticRegression(max_iter=1000, class_weight='balanced'))]:
        model.fit(X, labels[train])
        predictions[name] = model.predict(Y)
    print('grouped' if grouped else 'row', len(train), len(test),
          'shared text and shared bags (test rows)', overlap, bag_overlap,
          'empty vectors', (Y.getnnz(axis=1)==0).sum(), 'vocab', X.shape[1])
    for name, pred in predictions.items():
        report = classification_report(labels[test], pred, output_dict=True, zero_division=0)
        assert sum(report[c]['support'] for c in labels.unique()) == len(test)
        print(name, *(f'{score:.4%}' for score in (
            accuracy_score(labels[test], pred),
            f1_score(labels[test], pred, average='macro', zero_division=0),
            report['macro avg']['recall'], report['anger']['recall'])))
        if grouped:
            print("  accuracy on rows with vectors absent from training", (~shared).sum(),
                  f"{accuracy_score(labels[test][~shared], pred[~shared]):.4%}")
        if grouped and name == 'balanced LR':
            print(classification_report(labels[test], pred, digits=3, zero_division=0))


def main():
    df = pd.read_csv(ROOT / 'tweet_emotions.csv')
    assert df.shape == (40000, 3) and df.sentiment.nunique() == 13
    assert not df.isna().any().any()
    source = json.loads((ROOT / 'emotion_review.ipynb').read_text())
    assert any('def cleanText(' in ''.join(c['source']) and
               (ROOT / 'emotion_cleaner.py').read_text().split('\n', 1)[1].strip()
               in ''.join(c['source']) for c in source['cells'])
    texts = df.content.map(cleanText).str.strip()
    labels = df.sentiment
    analyze = CountVectorizer().build_analyzer()
    assert key('apple pear', analyze) == key('pear apple', analyze)
    assert key('apple pear', analyze) != key('apple apple pear', analyze)
    keys = texts.map(lambda t: key(t, analyze))
    print('distinct groups', keys.nunique(), 'empty bags', (keys=='').sum())
    split = train_test_split(df.index.to_numpy(), test_size=.5, random_state=45, stratify=labels)
    grouped = next(StratifiedGroupKFold(2, shuffle=True, random_state=45).split(texts, labels, keys))
    print('accuracy, macro F1, macro recall, anger recall')
    with threadpool_limits(limits=1):
        warnings.simplefilter('error', ConvergenceWarning)
        for indices, is_grouped in [(split, False), (grouped, True)]:
            evaluate(texts, labels, keys, *indices, is_grouped)


if __name__ == '__main__':
    main()
