"""The second tokenizer uses the same scoring and a separate cache."""

from bayes_template import Bayes_Classifier


class Best_Classifier(Bayes_Classifier):
    suffix = "_best"

    @staticmethod
    def tokenize(text):
        strip = str.maketrans("", "", " ?.!/;,:")
        return [word.lower().translate(strip) for word in text.split() if len(word) >= 3]
