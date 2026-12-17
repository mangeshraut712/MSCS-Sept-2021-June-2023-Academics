"""HW4 · Corrected notebook excerpts. See README for adaptations."""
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
    offset = max(log_prob_if_spam, log_prob_if_ham)
    spam = math.exp(log_prob_if_spam - offset)
    ham = math.exp(log_prob_if_ham - offset)
    return spam / (spam + ham)



def fit(spam, ham, smoothing=0.5):
    '''Estimate Bernoulli probabilities from two lists of messages.'''
    if smoothing <= 0:
        raise ValueError("Use positive smoothing")
    groups = [[tokenize(text) for text in group] for group in (spam, ham)]
    vocabulary = sorted(set().union(*groups[0], *groups[1]))

    def estimate(word, group):
        hits = sum(word in tokens for tokens in group)
        return (hits + smoothing) / (len(group) + 2 * smoothing)

    return [(word, estimate(word, groups[0]), estimate(word, groups[1]))
            for word in vocabulary]


if __name__ == "__main__":
    model = fit(["collect prize", "prize today"], ["team lunch", "team meeting"])
    for message in ["prize", "team", "unknown"]:
        print(message, spam_probability(model, message, 2, 2))
