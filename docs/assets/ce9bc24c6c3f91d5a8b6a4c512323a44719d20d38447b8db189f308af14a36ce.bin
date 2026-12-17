"""Module 3B · Adapted from working notebook cells [8, 14, 18, 22] (zero-based)."""
from collections import defaultdict, Counter


def count_coingredients(recipes):
    coingredients = defaultdict(lambda: Counter())
    for recipe in recipes:
        ingredients = sorted(set(recipe['ingredients']))
        for ingredient in ingredients:
            for coingredient in ingredients:
                coingredients[ingredient][coingredient] += 1
    return coingredients


def prob_ingredient(recipes, coingredients, ingredient):
    probability = coingredients[ingredient][ingredient] / len(recipes)
    return probability


def prob_ingredient_pair(recipes, coingredients, ingredient_a, ingredient_b):
    num_recipes = len(recipes)
    probability = coingredients[ingredient_a][ingredient_b] / num_recipes
    return probability


def prob_ingredient_given_ingredient(recipes, coingredients, ingredient_a, ingredient_b):
    probability = prob_ingredient_pair(recipes, coingredients, ingredient_a, ingredient_b) / prob_ingredient(recipes, coingredients, ingredient_b)
    return probability
