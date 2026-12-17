"""Independent practice using the archived recipes. Python 3 standard library only."""
from collections import Counter, defaultdict
from hashlib import sha256
from math import log
import json



def midterm(data):
    a, b = "garlic", "olive oil"
    recipes = {i: set(items) for i, (_,items) in data.items()}
    A = {i for i, items in recipes.items() if a in items}
    B = {i for i, items in recipes.items() if b in items}
    common = len(A & B)
    assert common == sum({a,b} <= items for items in recipes.values())
    return common/len(data), common/len(A), common/len(B), common*len(data)/(len(A)*len(B))


def final(data):
    train, test = [], []
    for label, items in data.values():
        items = tuple(sorted(set(items)))
        key = json.dumps(items, ensure_ascii=True).encode()
        target = test if int.from_bytes(sha256(key).digest(), 'big') % 5 == 0 else train
        target.append((label,items))
    assert not {x for _,x in train}.intersection(x for _,x in test)
    freq = Counter(y for y,_ in train)
    features = defaultdict(Counter)
    vocab = set()
    for y,x in train:
        features[y].update(x)
        vocab.update(x)
    assert set(freq) == {y for y,_ in test}
    denom = {y:log(sum(features[y].values())+len(vocab)) for y in freq}
    confusion = Counter()
    for actual,items in test:
        words = [w for w in items if w in vocab]
        def score(y):
            return log(freq[y]/len(train)) + sum(log(features[y][w]+1)-denom[y] for w in words)
        confusion[actual,max(sorted(freq),key=score)] += 1
    assert sum(confusion.values()) == len(test)
    majority = freq.most_common(1)[0][0]
    hits = sum(confusion[y,y] for y in freq)
    base = sum(confusion[majority,y] for y in freq)
    recall = sum(confusion[y,y]/sum(confusion[y,z] for z in freq) for y in freq)/len(freq)
    return len(train), len(test), hits/len(test), base/len(test), recall
