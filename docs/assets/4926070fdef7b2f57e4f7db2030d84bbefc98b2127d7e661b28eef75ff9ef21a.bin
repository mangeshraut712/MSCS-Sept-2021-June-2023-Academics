import java.time.LocalDate;
import java.util.*;

/** Supplemental exercises based on the Week 3–9 lab worksheets. */
public class LabPractice {
    record Quiz(int decimal, int binarySource) {
        public String toString() {
            return "Convert decimal " + decimal + " to binary.\nConvert binary "
                + Integer.toBinaryString(binarySource) + " to decimal.";
        }
    }

    static class RecipeIngredient extends Ingredients {
        private final String measure;

        RecipeIngredient(String name, String type, int units, String measure, double calories) {
            super(name, type, units, calories);
            this.measure = measure;
        }

        public String toString() {
            return getUnit() + " " + (measure.isEmpty() ? "" : measure + " ") + getName()
                + " (" + getType() + ", " + getCalories() + " calories)";
        }
    }

    static String ingredientType(Scanner input) {
        String type = input.nextLine().strip().toLowerCase(Locale.ROOT);
        if (type.isEmpty()) throw new IllegalArgumentException("Missing ingredient type");
        return type;
    }

    static void recipe(Scanner input) {
        var recipe = new ArrayList<Ingredients>();
        System.out.println("Enter name, type, quantity (e.g. 1 cup) and calories for that quantity on separate lines. End with DONE.");
        while (true) {
            String name = input.nextLine().strip();
            if (name.isEmpty()) throw new IllegalArgumentException("Missing ingredient name");
            if (name.equalsIgnoreCase("DONE")) break;
            String type = ingredientType(input);
            String[] quantity = input.nextLine().trim().split("\\s+", 2);
            int units = Integer.parseInt(quantity[0]);
            String measure = quantity.length == 2 ? quantity[1] : "";
            double calories = Double.parseDouble(input.nextLine());
            if (units <= 0 || calories < 0 || !Double.isFinite(calories))
                throw new IllegalArgumentException("Invalid ingredient");
            recipe.add(new RecipeIngredient(name, type, units, measure, calories));
        }
        Driver driver = new Driver();
        driver.addIngredients(recipe);
        driver.displayRecipe();
        System.out.println("Enter servings, then ingredient type on the next line.");
        int servings = Integer.parseInt(input.nextLine());
        if (servings <= 0) throw new IllegalArgumentException("Servings must be positive");
        double total = driver.getTotalCalories();
        if (!Double.isFinite(total)) throw new IllegalArgumentException("Total calories out of range");
        System.out.println("Total calories " + total + "\nCalories per serving " + total / servings);
        driver.getIngredientsByType(ingredientType(input));
    }

    record Item(String name, String brand, int cents, String location, boolean food,
                int desired, int actual, LocalDate sellBy) implements inventory {
        boolean taxable() { return !food; }
        public boolean hasExpiredFood(LocalDate date) {
            return food && sellBy != null && sellBy.isBefore(date);
        }
        boolean dueSoon(LocalDate date) {
            return food && sellBy != null && !hasExpiredFood(date) && !sellBy.isAfter(date.plusDays(7));
        }
    }

    static void inventoryDemo() {
        LocalDate today = LocalDate.of(2022, 5, 1);
        var items = List.of(
            new Item("Milk", "Farm", 320, "Cold", true, 8, 7, today.plusDays(7)),
            new Item("Paper Towels", "Roll", 250, "A", false, 5, 10, null),
            new Item("Oreos", "Oreo", 310, "B", true, 8, 8, today.plusDays(8)),
            new Item("Doritos", "Doritos", 350, "B", true, 5, 6, null),
            new Item("Scissors", "Cut", 410, "A", false, 3, 3, null),
            new Item("Yogurt", "Farm", 120, "Cold", true, 5, 4, today),
            new Item("Canned beans", "Garden", 130, "C", true, 9, 1, null),
            new Item("Lighter", "Fire", 235, "A", false, 3, 1, null));
        assert new Item("Old milk", "Farm", 100, "Cold", true, 1, 1, today.minusDays(1)).hasExpiredFood(today);
        for (Item item : items) System.out.println(item + " taxable=" + item.taxable());
        System.out.println("Due soon " + items.stream().filter(i -> i.dueSoon(today)).map(Item::name).toList());
        System.out.println("Surplus " + items.stream().filter(i -> i.actual > i.desired).map(Item::name).toList());
    }

    static void temperatures(Scanner input) {
        System.out.println("Enter count, readings, start index and exclusive end index.");
        int count = input.nextInt();
        if (count <= 0) throw new IllegalArgumentException("Count must be positive");
        int[] data = new int[count];
        for (int i = 0; i < count; i++) data[i] = input.nextInt();
        IntSummaryStatistics stats = Arrays.stream(data).summaryStatistics();
        System.out.println("Min " + stats.getMin() + " Max " + stats.getMax()
            + " Range " + ((long) stats.getMax() - stats.getMin()) + " Average " + stats.getAverage());
        int start = input.nextInt(), end = input.nextInt();
        if (start < 0 || start >= end || end > count) throw new IllegalArgumentException("Invalid span");
        System.out.println("Span average " + Arrays.stream(data, start, end).average().orElseThrow());
    }

    static class Student {
        final String last, first;
        Student previous, next;
        Student(String last, String first) { this.last = last; this.first = first; }
        public String toString() { return first + " " + last; }
        void describe() { System.out.println(previous + " <- " + this + " -> " + next); }
    }

    static void drill() {
        var students = new ArrayList<>(List.of(new Student("Lee", "Jo"), new Student("Ali", "Sam"),
            new Student("Yu", "Bo"), new Student("Lee", "Alex")));
        students.sort(Comparator.comparing((Student s) -> s.last).thenComparing(s -> s.first));
        Student previous = null;
        for (Student current : students) {
            current.previous = previous;
            if (previous != null) previous.next = current;
            previous = current;
        }
        for (Student current = students.get(0); current != null; current = current.next) current.describe();
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        try {
            switch (input.next()) {
                case "quiz" -> {
                    Random random = new Random();
                    System.out.println(new Quiz(random.nextInt(1, 1001), random.nextInt(1, 1001)));
                }
                case "recipe" -> { input.nextLine(); recipe(input); }
                case "inventory" -> inventoryDemo();
                case "dice" -> {
                    RandomArray rolls = new RandomArray();
                    rolls.zeroandoneArray(new int[100]);
                    int[] single = new int[100];
                    rolls.diceArray(single);
                    int[] counts = new int[7];
                    for (int roll : single) counts[roll]++;
                    for (int face = 1; face <= 6; face++)
                        System.out.println(face + ": " + "*".repeat(counts[face]));
                    rolls.histogram(rolls.twodiceArray(new int[100][2]));
                }
                case "music" -> List.of(new Drum(), new Guitar(), new Piano(), new Violin()).forEach(Music::sound);
                case "temperatures" -> temperatures(input);
                case "drill" -> drill();
                default -> throw new IllegalArgumentException("Unknown exercise");
            }
        } catch (IllegalArgumentException | NoSuchElementException error) {
            System.out.println("Input error: " + error.getMessage());
        }
    }
}
