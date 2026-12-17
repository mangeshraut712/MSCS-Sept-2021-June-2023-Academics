"""Module 2C · Adapted from working notebook cells [8, 33, 38] (zero-based)."""
from itertools import combinations
import networkx as nx


def create_recipe_graph(recipe_data):
    graph = nx.Graph()
    for row in recipe_data:
        ingredients = sorted(set(row['ingredients']))
        graph.add_nodes_from(ingredients)
        graph.add_edges_from(combinations(ingredients, 2))
    return graph


def unlinked(graph, node_name):
    neighbors = graph[node_name]
    return [name for name in graph if name != node_name and name not in neighbors]


def likely_ingredients(graph, node_name):
    a = unlinked(graph, node_name)
    b = nx.jaccard_coefficient(graph, ebunch=[(node_name, itr) for itr in a])
    sorted_similarities = sorted(b, reverse=True, key=lambda x: x[2])
    return sorted_similarities
