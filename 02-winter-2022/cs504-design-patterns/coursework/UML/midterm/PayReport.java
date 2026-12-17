import java.util.List;

/** Reconstructed demonstration of the early midterm's salary-plus-bonus rule. */
public class PayReport {
    public static void main(String[] args) {
        List<Corporation> staff = List.of(new Managers("M1", 84000., 2500.),
            new Engineers("E1", 60000., 1200.), new Engineers("E2", 67000., 1500.));
        Corporation reporter = staff.get(0);
        Double[] pay = staff.stream().map(Corporation::calculateBonus).toArray(Double[]::new);
        List<Double> sorted = reporter.heapSort(pay);
        assert sorted.equals(reporter.bubbleSort(pay));
        assert sorted.equals(reporter.ShellSort(pay));
        reporter.reportStatistics(sorted.size(), sorted.get(0), sorted.get(sorted.size()-1));
    }
}
