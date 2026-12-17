from review_metrics import score_reviews
import math, os, pickle, re
import shutil
import time
from os.path import exists


class Bayes_Classifier:
    def __init__(self, trainDirectory="train"):
        self.train_directory = trainDirectory
        self.use_cache = os.fspath(trainDirectory) == "train"
        if self.use_cache and exists("positive.p") and exists("negative.p"):
            with open("positive.p", "rb") as positive, open("negative.p", "rb") as negative:
                self.positive = pickle.load(positive)
                self.negative = pickle.load(negative)
        else:
            self.train()
        self.total_words_positive, self.total_words_negative = self.find_totals()
        self.total_words = self.total_words_positive + self.total_words_negative
        # Each class distributes mass over the same vocabulary and one unknown bucket.
        self.vocabulary_size = len(self.positive.keys() | self.negative.keys()) + 1

    def find_totals(self):
        positive = 0
        negative = 0
        for key in self.positive:
            positive += self.positive[key]
        for key in self.negative:
            negative += self.negative[key]
        return positive, negative

    def test(self, address):
        return score_reviews(self, address)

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
            token = self.tokenize(filepath)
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
        with open("positive.p", "wb") as positive, open("negative.p", "wb") as negative:
            pickle.dump(self.positive, positive)
            pickle.dump(self.negative, negative)

    def classify(self, sText):
        positive = math.log(self.total_words_positive / self.total_words)
        negative = math.log(self.total_words_negative / self.total_words)
        pos_total = self.total_words_positive + self.vocabulary_size
        neg_total = self.total_words_negative + self.vocabulary_size
        for word in self.tokenize(sText):
            positive += math.log((self.positive.get(word, 0) + 1) / pos_total)
            negative += math.log((self.negative.get(word, 0) + 1) / neg_total)
        return "positive" if positive > negative else "negative"

    def loadFile(self, sFilename):
        '''Given a file name, return the contents of the file as a string.'''

        f = open(sFilename, "r")
        sTxt = f.read()
        f.close()
        return sTxt

    def save(self, dObj, sFilename):
        '''Given an object and a file name, write the object to the file using pickle.'''

        with open(sFilename, "wb") as f:
            pickle.dump(dObj, f)

    def load(self, sFilename):
        '''Given a file name, load and return the object stored in the file.'''

        with open(sFilename, "rb") as f:
            return pickle.load(f)

    def tokenize(self, sText):
        '''Given a string of text sText, returns a list of the individual tokens that
        occur in that string (in order).'''

        lTokens = []
        sToken = ""
        for c in sText:
            if re.match("[a-zA-Z0-9]", str(c)) != None or c == "\'" or c == "_" or c == '-':
                sToken += c
            else:
                if sToken != "":
                    lTokens.append(sToken)
                    sToken = ""
                if c.strip() != "":
                    lTokens.append(str(c.strip()))

        if sToken != "":
            lTokens.append(sToken)

        return lTokens
