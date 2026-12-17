"""HW4 · Original notebook excerpts. See README for adaptations."""
import math
import re


def tokenize(text):
    return set(re.findall(r"[a-z0-9']+", text.lower()))


def spam_probability(word_probs, message, total_spams, total_non_spams, k=0.5):
    uniqueWords = tokenize(message)
    log_prob_if_spam = log_prob_if_ham = 0
    for word, prob_if_spam, prob_if_ham in word_probs:
        if word in uniqueWords:
            log_prob_if_spam += math.log(prob_if_spam)
            log_prob_if_ham += math.log(prob_if_ham)
        else:
            log_prob_if_spam += math.log(1 - prob_if_spam)
            log_prob_if_ham += math.log(1 - prob_if_ham)
    prob_spam = math.exp(log_prob_if_spam)
    prob_ham = math.exp(log_prob_if_ham)
    return prob_spam / (prob_spam + prob_ham)
