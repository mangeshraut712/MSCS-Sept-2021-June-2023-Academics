"""Synthetic examples. Use --full for the numerical and graph exercises."""
import argparse
import sys

sys.dont_write_bytecode = True


def core():
    import a1b_context as context
    import a2d_baskets as baskets
    import a3b_probability as probability
    import practice

    doc, index = context.index_book([[["one", "two"], ["two"]]])
    assert context.fast_kwic(doc, index, ["two"])["two"][1] == [[0, 1, 0], ["two"]]
    rows = [{"ingredients": x} for x in [["salt", "salt", "egg"], ["salt"], ["egg", "oil"]]]
    counts, frequent = baskets.train(rows * 25)
    assert counts[1]["salt",] == 50
    assert baskets.recommend(["salt"], frequent) == [("egg", 25)]
    pairs = probability.count_coingredients(rows)
    assert probability.prob_ingredient_given_ingredient(rows, pairs, "egg", "salt") == .5
    data = {0: ("a", ["garlic", "olive oil"]), 1: ("a", ["garlic"]), 2: ("b", ["rice"])}
    assert practice.midterm(data) == (1/3, .5, 1, 1.5)
    data = {i: (i % 2, ["rice" if i % 2 else "bread", str(i % 40)]) for i in range(80)}
    n, m, accuracy, baseline, recall = practice.final(data)
    assert n + m == 80 and accuracy == recall == 1 and baseline < 1
    print("Passed 1B, 2D, 3B, midterm and final practice")


def full():
    import numpy as np
    import pandas as pd
    import a1a_locations as locations
    import a1c_similarity as similarity
    import a2a_series as series
    import a2b_pay as pay
    import a2c_graph as graph
    import a3a_separator as separator
    import a4a_projection as projection
    import a4b_sentiment as sentiment
    import emotion

    frame = pd.DataFrame({"Location": ["A", "B"], "x": [1, 0], "y": [2, 0]}, index=[3, 8])
    assert locations.get_location_difference_dict(frame, "x", "y") == {"A": -1}
    assert locations.compute_cosine_similarity(frame, ["x", "y"])[0] == ("A", "B", 0)
    matrix = np.array([[0, 0], [1, 0], [2, 0]])
    assert similarity.most_similar("b", list("abc"), matrix, 1) == [[2, 1, "c"]]
    days = pd.date_range("2022-06-01", periods=3)
    daily = pd.DataFrame({"x": [1, 2, 3], "y": [1, 1, 1]}, index=days)
    assert series.standardize(daily).y.eq(0).all()
    assert series.detrend_weekly(daily).x.eq(1).all()
    assert series.diff(series.smooth(daily)).x.tolist() == [.5, .5]
    salaries = pd.DataFrame({"annual_salary": [20870, 0], "ytd_overtime_gross": [30, 20]})
    assert pay.add_overtime(salaries).overtime_hours.tolist() == [2]
    g = graph.create_recipe_graph([{"ingredients": list(x)} for x in ("aab", "bc")])
    assert len(g.edges) == 2 and graph.likely_ingredients(g, "a") == [("a", "c", 1)]
    data = np.array([[-2., 0], [-1., 0], [1., 0], [2., 0]])
    labels = np.array([-1, -1, 1, 1])
    weights, biases = separator.GD(data, labels, np.array([.5, 0]), 0, iter_num=1)
    assert weights[0][0] > .5 and separator.separated(data, labels, weights[0], biases[0]).all()
    train, test = projection.project(data, np.array([[3., 1], [-3., 1]]), .9)
    assert train.shape == (4, 1)
    assert projection.train_model(train, labels).predict(test).tolist() == [1, -1]
    source = ["blue sky", "heavy rain"]
    target = ["sky blue today", "rain rain"]
    prediction, vec = sentiment.classify(source, [1, 0], target)
    assert sentiment.metrics([1, 0], prediction) == (1, 1, 1, 1)
    assert "today" not in vec.vocabulary_
    assert emotion.key(source[0], vec.build_analyzer()) != emotion.key(target[0], vec.build_analyzer())
    assert emotion.shared_vectors(vec.transform(source), vec.transform(target)).tolist() == [True, False]
    print("Passed 1A, 1C, 2A–2C, 3A, 4A–4B and emotion overlap")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without optimization to enable assertions.")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true")
    core()
    if parser.parse_args().full:
        full()
    else:
        print("For remaining modules install requirements.txt and run with --full")
