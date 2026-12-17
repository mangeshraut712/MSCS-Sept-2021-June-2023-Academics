"""Exercise both classifiers without reading or replacing archived models."""

import os
from pathlib import Path
import tempfile
import unittest

from bayes_template import Bayes_Classifier
from best_classifier import Best_Classifier


class ModelTests(unittest.TestCase):
    def setUp(self):
        work = tempfile.TemporaryDirectory()
        self.addCleanup(work.cleanup)
        self.addCleanup(os.chdir, os.getcwd())
        os.chdir(work.name)
        Path("train").mkdir()
        Path("train/sample-5-a.txt").write_text("good great")
        Path("train/sample-1-a.txt").write_text("bad poor")

    def test_custom_training_does_not_read_or_replace_default_cache(self):
        Path("other").mkdir()
        Path("other/sample-5-a.txt").write_text("bad poor")
        Path("other/sample-1-a.txt").write_text("good great")
        for classifier in (Bayes_Classifier, Best_Classifier):
            self.assertEqual(classifier().classify("good"), "positive")
            self.assertEqual(classifier(Path("other")).classify("good"), "negative")
            self.assertEqual(classifier().classify("good"), "positive")
            self.assertEqual(classifier().classify("unseen"), classifier().classify(""))

    def test_holdout_filters_bytes_across_names_and_labels(self):
        from check_holdout import partition
        from review_metrics import score_paths

        Path("validate").mkdir()
        Path("test").mkdir()
        Path("validate/v-1-x.txt").write_text("validation only")
        Path("validate/v-5-y.txt").write_text("good great")
        Path("test/t-1-a.txt").write_text("good great")
        Path("test/t-5-b.txt").write_text("validation only")
        Path("test/t-3-c.txt").write_text("neutral")
        remaining = Path("test/t-5-d.txt")
        remaining.write_text("great good")
        counts, paths = partition(Path("."))
        self.assertEqual(counts, (3, 1, 2))
        self.assertEqual(paths, [remaining])
        movies = Path("movies_reviews")
        movies.mkdir()
        for index, text in enumerate(["good great", "validation only", "great good", "new"]):
            (movies / f"movie-5-{index}.txt").write_text(text)
        self.assertEqual(partition(Path("."), audit_movies=True), (counts, paths, (4, 1)))
        self.assertEqual(score_paths(Bayes_Classifier(), paths), (1.0, 1.0))

    def test_neutral_reviews_are_ignored(self):
        Path("train/sample-3-a.txt").write_text("good great")
        for classifier in (Bayes_Classifier, Best_Classifier):
            model = classifier()
            self.assertEqual(model.total_words, 4)
            self.assertEqual(model.test("train"), (1.0, 1.0))

    def test_training_reload_and_partial_cache(self):
        for classifier, suffix in [(Bayes_Classifier, ""), (Best_Classifier, "_best")]:
            for stage in ["train", "reload", "recover"]:
                with self.subTest(classifier=classifier.__name__, stage=stage):
                    if stage == "recover":
                        Path(f"positive{suffix}.p").unlink()
                    model = classifier()
                    self.assertEqual(model.total_words, 4)
                    self.assertEqual(model.classify("good " * 3000), "positive")
                    self.assertEqual(model.classify("bad " * 3000), "negative")

    def test_practice_final_confusion_matrix(self):
        # ASSESSMENTS.md, final question 2. Give the two classes equal priors.
        Path("test").mkdir()
        for rating, word, count in [(5, "good", 8), (1, "good", 2),
                                    (1, "bad", 5), (5, "bad", 1)]:
            for index in range(count):
                Path(f"test/{word}-{rating}-{index}.txt").write_text(word)
        for classifier in (Bayes_Classifier, Best_Classifier):
            self.assertEqual(classifier().test("test"), (13 / 16, 16 / 19))

    def test_scores_with_no_positive_predictions(self):
        Path("test").mkdir()
        Path("test/.DS_Store").touch()
        Path("test/sample-1-a.txt").write_text("bad")
        for classifier in (Bayes_Classifier, Best_Classifier):
            model = classifier()
            self.assertEqual(model.test("test"), (1.0, 0.0))
            self.assertEqual(model.test("train"), (1.0, 1.0))
            with self.assertRaises(ValueError):
                model.test("missing")

    def test_binary_round_trip(self):
        model = Bayes_Classifier()
        model.save(model.positive, "copy.p")
        self.assertEqual(model.load("copy.p"), model.positive)


if __name__ == "__main__":
    unittest.main()
