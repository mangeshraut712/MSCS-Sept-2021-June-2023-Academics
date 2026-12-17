from review_metrics import score_reviews
import math
import os
import pickle
import re
import shutil
import time
from os.path import exists


class Best_Classifier:
    def __init__(self, trainDirectory="train"):
        self.train_directory = trainDirectory
        self.use_cache = os.fspath(trainDirectory) == "train"
        if self.use_cache and exists("positive_best.p") and exists("negative_best.p"):
            with open("positive_best.p", "rb") as positive, open("negative_best.p", "rb") as negative:
                self.positive = pickle.load(positive)
                self.negative = pickle.load(negative)
        else:
            self.train()
        self.total_words_positive, self.total_words_negative = self.find_totals()
        self.total_words = self.total_words_positive + self.total_words_negative
        # Each class distributes mass over the same vocabulary and one unknown bucket.
        self.vocabulary_size = len(self.positive.keys() | self.negative.keys()) + 1

    def find_totals(self):
        '''find the total number of positive and negative words seperately and then combine them both'''
        positive = 0
        negative = 0
        for key in self.positive:
            positive += self.positive[key]
        for key in self.negative:
            negative += self.negative[key]
        return positive, negative

    def test(self, address):
        return score_reviews(self, address)

    def intelligent_tokenizer(self, sText):
        tokens = []
        sText = sText.split()
        for word in sText:
            if len(word) >= 3:
                word = word.lower()
                for char in word:
                    if char in " ?.!/;,:":
                        word = word.replace(char, '')
                tokens.append(word)
        return tokens

    def train(self):
        '''Trains the Naive Bayes Sentiment Classifier.'''
        self.positive = {}
        self.negative = {}
        for file in os.listdir(self.train_directory):
            if not file.endswith(".txt"):
                continue
            file_rating = int(file.split("-")[1])
            if file_rating == 3:  # Match the binary evaluation split.
                continue
            filepath = self.loadFile(os.path.join(self.train_directory, file))
            token = self.intelligent_tokenizer(
                filepath)
            for word in token:
                if file_rating > 3:
                    if word in self.positive:
                        self.positive[word] = self.positive[word] + 1
                    else:
                        self.positive[word] = 1
                else:
                    if word in self.negative:
                        self.negative[word] = self.negative[word] + 1
                    else:
                        self.negative[word] = 1
        if not self.positive or not self.negative:
            raise ValueError("Training requires both positive and negative reviews")
        if not self.use_cache:
            return
        with open("positive_best.p", "wb") as positive, open("negative_best.p", "wb") as negative:
            pickle.dump(self.positive, positive)
            pickle.dump(self.negative, negative)

    def classify(self, sText):
        positive = math.log(self.total_words_positive / self.total_words)
        negative = math.log(self.total_words_negative / self.total_words)
        pos_total = self.total_words_positive + self.vocabulary_size
        neg_total = self.total_words_negative + self.vocabulary_size
        for word in self.intelligent_tokenizer(sText):
            positive += math.log((self.positive.get(word, 0) + 1) / pos_total)
            negative += math.log((self.negative.get(word, 0) + 1) / neg_total)
        return "positive" if positive > negative else "negative"

    def loadFile(self, sFilename):
        '''Given a file name, return the contents of the file as a string.'''

        f = open(sFilename, "r")
        sTxt = f.read()
        f.close()
        return sTxt
