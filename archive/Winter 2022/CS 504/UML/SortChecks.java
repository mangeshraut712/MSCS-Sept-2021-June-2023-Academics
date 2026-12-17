import java.util.*;

public class SortChecks {
    public static void main(String[] args) {
        Random random = new Random(504);
        Sorts sorts = new Sorts();
        for (int n = 0; n <= 64; n++) {
            List<Double> values = new ArrayList<>();
            for (int i = 0; i < n; i++) values.add(random.nextInt(15) - 7.0);
            List<Double> input = List.copyOf(values);
            Collections.sort(values);
            assert sorts.bubbleSort(input).equals(values);
            assert sorts.shellSort(input).equals(values);
            assert sorts.heapSort(input).equals(values);
        }
        assert sorts.heapSort(List.of("Z", "A", "Z")).equals(List.of("A", "Z", "Z"));
        System.out.println("Sort checks passed");
    }
}
