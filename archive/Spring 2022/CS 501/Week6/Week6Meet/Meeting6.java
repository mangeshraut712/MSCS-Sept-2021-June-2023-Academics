// Reconstruction from Week6Meet_Template.docx. Run with -ea.
import java.util.Arrays;

public class Meeting6 {
    record Planet(String name) {}

    static void print(String... names) {
        for (String name : names) System.out.println(name);
    }

    static String[][] seats(int rows) {
        String[][] result = new String[rows][6];
        for (int row = 0; row < rows; row++)
            for (int col = 0; col < 6; col++)
                result[row][col] = Integer.toString(row + 1) + (char) ('A' + col);
        return result;
    }

    public static void main(String[] args) {
        int[] numbers = new int[50];
        String[] inner = {"Mercury", "Venus", "Earth", "Mars"};
        System.out.println(inner[2]);
        print(inner);
        print();
        String[] names = {"Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"};
        Planet[] all = Arrays.stream(names).map(Planet::new).toArray(Planet[]::new);
        assert numbers.length == 50 && all.length == 8 && all[2].name().equals(inner[2]);
        try {
            System.out.println(all[8]);
            throw new AssertionError("Missing bounds check");
        } catch (ArrayIndexOutOfBoundsException expected) {
            System.out.println(expected.getClass().getSimpleName());
        }
        String[][] plane = seats(22);
        assert plane[9][2].equals("10C") && plane[21][0].equals("22A");
        for (String[] row : plane) System.out.println(String.join(" ", row));
    }
}
