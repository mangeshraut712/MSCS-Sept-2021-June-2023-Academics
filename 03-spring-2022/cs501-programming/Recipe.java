import java.util.List;
import java.util.Locale;

public class Recipe {
    record Ingredient(String name, String type, double calories) {
        Ingredient {
            name = name.strip();
            type = type.strip().toLowerCase(Locale.ROOT);
            if (name.isEmpty() || type.isEmpty() || !Double.isFinite(calories) || calories < 0)
                throw new IllegalArgumentException("Invalid ingredient");
        }
    }

    static double perServing(List<Ingredient> ingredients, String type, int servings) {
        if (servings < 1 || type.isBlank()) throw new IllegalArgumentException();
        String category = type.strip().toLowerCase(Locale.ROOT);
        double total = ingredients.stream().filter(i -> i.type().equals(category))
                .mapToDouble(Ingredient::calories).sum();
        if (!Double.isFinite(total)) throw new ArithmeticException("Total out of range");
        return total / servings;
    }

    public static void main(String[] args) {
        var meal = List.of(new Ingredient("Beans", "Protein", 180),
                           new Ingredient("Tofu", "protein", 120),
                           new Ingredient("Rice", "grain", 220));
        assert perServing(meal, " PROTEIN ", 2) == 150;
        assert perServing(meal, "fruit", 1) == 0;
        try {
            perServing(meal, "grain", 0);
            throw new AssertionError("Invalid portion count accepted");
        } catch (IllegalArgumentException expected) { }
        System.out.println(perServing(meal, "protein", 2));
    }
}
