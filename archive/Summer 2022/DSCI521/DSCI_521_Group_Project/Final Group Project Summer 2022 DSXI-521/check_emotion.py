"""Execute the working notebook in memory with an isolated kernel."""
from pathlib import Path
from hashlib import sha256
import os
import nbformat
from nbclient import NotebookClient

folder = Path(__file__).resolve().parent
os.chdir(folder)
os.environ["MPLBACKEND"] = "Agg"
assert sha256((folder / "tweet_emotions.csv").read_bytes()).hexdigest() == (
    "cbceef78546853a516edb24689bd9a78cc2a2d6bcc5d5cc9a9e3dee6f923c199"
), "Tweet archive changed. Recheck the documented split and scores."
nb = nbformat.read("emotion_review.ipynb", as_version=4)
nbformat.validate(nb)
nb.cells.append(nbformat.v4.new_code_cell("""
raw = loadDataset()
assert raw.shape == (40000, 3) and raw.sentiment.nunique() == 13
assert raw.tweet_id.is_unique and not raw.isna().any().any()
assert TwitterDataset.sentiment_emotions.value_counts().to_dict() == {
    'Positive': 8694, 'Neutral': 5992, 'Negative': 3934
}
assert len(TwitterDataset) == 18620 and len(emotion_list) == 7
assert TwitterDataset.groupby('sentiment').size().max() == 3000
assert TwitterDataset.groupby('sentiment').sentiment_emotions.nunique().eq(3).all()
assert TwitterDataset.content.iloc[::100].map(get_sentiment).equals(
    TwitterDataset.sentiment_emotions.iloc[::100])
assert (mergedDataFrame.sum().sort_index() == token_counts.sort_index()).all()
assert ((mergedDataFrame > 0).sum().sort_index() == unique_counts.sort_index()).all()
assert np.allclose(wordStatistics[sentiments].sum(), 1)
assert len(top_words) == 70
assert len(train_text) == len(test_text) == 9310
assert train_text.index.intersection(test_text.index).empty
assert train_text.index.equals(y_train.index) and test_text.index.equals(y_test.index)
assert set(cv.vocabulary_) == {token for t in train_text for token in cv.build_analyzer()(t)}
print(TwitterDataset.sentiment_emotions.value_counts())
print('Train/test', X_train.shape, X_test.shape)
print('Test rows also in training after stripping', test_text.str.strip().isin(train_text.str.strip()).sum())
print('Majority accuracy', (y_test == y_train.mode().iloc[0]).mean())
assert unseen.equals(~test_text.str.strip().isin(train_text.str.strip()))
assert unseen.sum() == 9143
assert X_train.shape == X_test.shape == (9310, 12890)
expected = {
    "Majority baseline": (16.11, 16.05),
    "Naive Bayes": (32.02, 31.73),
    "Logistic regression": (33.83, 33.41),
}
assert predictions.keys() == expected.keys()
for name, pred in predictions.items():
    assert (round(100 * accuracy_score(y_test, pred), 2),
            round(100 * accuracy_score(y_test[unseen], pred[unseen]), 2)) == expected[name]
    print(name, accuracy_score(y_test[unseen], pred[unseen]))
for model, pred in [(nv_model,y_pred_for_nv), (lr_model,y_pred_lr)]:
    assert np.array_equal(model.predict(X_test), pred)
    assert np.isclose(sum(predict_emotion("I love coding",model).values()), 1)
    print(type(model).__name__, accuracy_score(y_test,pred))
"""))
NotebookClient(nb, kernel_name="python3", timeout=180).execute()
for output in nb.cells[-1].outputs:
    if output.output_type == "stream":
        print(output.text, end="")
