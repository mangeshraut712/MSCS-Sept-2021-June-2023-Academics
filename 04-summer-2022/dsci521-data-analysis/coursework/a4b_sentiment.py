"""Module 4B · Adapted from working notebook cells [11, 13, 16] (zero-based)."""
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import accuracy_score, precision_recall_fscore_support


def classify(train_texts, y_train, test_texts):
    sentiment_features = CountVectorizer(dtype=np.int32)
    train = sentiment_features.fit_transform(train_texts)
    test = sentiment_features.transform(test_texts)
    classifier = MultinomialNB().fit(train, y_train)
    return classifier.predict(test), sentiment_features


def metrics(actual, predicted):
    precision, recall, f1, _ = precision_recall_fscore_support(actual, predicted, average='binary', zero_division=0)
    return (accuracy_score(actual, predicted), precision, recall, f1)
