"""Independent practice using the archived recipes. Python 3 standard library only."""
from collections import Counter, defaultdict
from hashlib import sha256
from pathlib import Path
from math import log
import json

root = Path(__file__).resolve().parent / 'Assignment 2'
def read(module):
    raw = json.loads((root / ('module-' + module) / 'data/train.json').read_text())
    indexed = {row['id']: (row['cuisine'], tuple(sorted(set(row['ingredients'])))) for row in raw}
    assert len(indexed) == len(raw)
    return indexed

def midterm(data):
    a, b = "garlic", "olive oil"
    recipes = {i: set(items) for i, (_,items) in data.items()}
    A = {i for i, items in recipes.items() if a in items}
    B = {i for i, items in recipes.items() if b in items}
    common = len(A & B)
    assert common == sum({a,b} <= items for items in recipes.values())
    assert (len(A), len(B), common) == (7380, 7971, 2080)
    assert round(100*common/len(B), 2) == 26.09
    print('reverse confidence', common/len(B))
    print('total, garlic, olive oil, both',len(data),len(A),len(B),common)
    print('support, confidence, lift', common/len(data),common/len(A),common*len(data)/(len(A)*len(B)))

def final(data):
    train, test = [], []
    for label, items in data.values():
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
    assert (len(train), len(test), len(freq), len(vocab)) == (31873, 7901, 20, 6329)
    assert (hits, majority, base) == (5764, "italian", 1572)
    assert round(100 * recall, 2) == 55.97
    print('train, test, labels, vocabulary',len(train),len(test),len(freq),len(vocab))
    print('correct, accuracy, majority, baseline, macro recall',hits,hits/len(test),majority,base/len(test),recall)

if __name__ == '__main__':
    data = read("C")
    other = read("D")
    print('same IDs',data.keys()==other.keys(),'identical records',sum(data[i]==other.get(i) for i in data))
    assert len(data) == 39774 and data == other
    midterm(data)
    final(data)
