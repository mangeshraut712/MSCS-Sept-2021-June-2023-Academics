"""Module 1A · Adapted from working notebook cells [33, 38] (zero-based)."""
import numpy as np


def get_location_difference_dict(data, column1, column2):
    location_diff_dict = {}
    for index, row in data.iterrows():
        if row[column1] != row[column2]:
            location_diff_dict[row['Location']] = row[column1] - row[column2]
    return location_diff_dict


def compute_cosine_similarity(data, similarity_columns):
    data = data.reset_index(drop=True)
    similarity_list = []
    for loc1 in range(data.shape[0]):
        for loc2 in range(data.shape[0]):
            if loc1 != loc2:
                u = np.array(data.loc[loc1, similarity_columns].fillna(0), dtype=float)
                v = np.array(data.loc[loc2, similarity_columns].fillna(0), dtype=float)
                scale = np.linalg.norm(u) * np.linalg.norm(v)
                cosSim = u.dot(v) / scale if scale else 0.0
                similarity_list.append(tuple((data['Location'][loc1], data['Location'][loc2], cosSim)))
    return similarity_list
