"""Module 2D · Adapted from working notebook cells [8, 12, 16, 23, 27] (zero-based)."""
from collections import Counter
from itertools import combinations


def count_items(recipes):
    counts = Counter()
    for i in recipes:
        for ingredient in sorted(set(i['ingredients'])):
            counts[tuple([ingredient])] += 1
    return counts


def store_frequent(candidates, threshold=25):
    frequent = Counter()
    for i in list(candidates.keys()):
        if candidates[i] >= threshold:
            frequent[i] = candidates[i]
        else:
            pass
    return frequent


def get_next(recipes, frequent, threshold=25):
    counts = Counter()
    if not frequent:
        return counts
    size = len(next(iter(frequent))) + 1
    for recipe in recipes:
        for item in combinations(sorted(set(recipe['ingredients'])), size):
            if all((part in frequent for part in combinations(item, size - 1))):
                counts[item] += 1
    return counts


def train(recipes, size=4):
    candidates = dict()
    frequent = dict()
    count = count_items(recipes)
    candidates[1] = count
    frequent[1] = store_frequent(count, 25)
    for j in range(2, size + 1):
        candidates[j] = get_next(recipes, frequent[j - 1])
        frequent[j] = store_frequent(candidates[j])
    return (candidates, frequent)


def recommend(basket, frequent):
    items = set(basket)
    size = len(items) + 1
    if size not in frequent:
        return 'No candidates computed for baskets of this size!'
    recommendations = []
    for candidate, count in frequent[size].items():
        remaining = set(candidate) - items
        if len(remaining) == 1:
            recommendations.append((remaining.pop(), count))
    return sorted(recommendations, key=lambda pair: (-pair[1], pair[0]))
