import java.util.List;

/** Exercise each strategy via the same factory used by the midterm demo. */
public class StrategyChecks {
    public static void main(String[] args) {
        SortingFactory factory = new SortingFactory();
        List<Double> totals = List.of(
            new Managers("M", 50000., 2500.).bonusCalculation(),
            new Employee("A", 100000., 1000.).bonusCalculation(),
            new Engineers("E", 10000., 1000.).bonusCalculation());
        for (String name : List.of("HeapSort", "BubbleSort", "ShellSort"))
            assert factory.create(name).sort(totals).equals(List.of(10100., 51000., 101000.));
        try {
            factory.create("Unknown");
            throw new AssertionError("Unexpected strategy");
        } catch (IllegalArgumentException expected) {}
    }
}
