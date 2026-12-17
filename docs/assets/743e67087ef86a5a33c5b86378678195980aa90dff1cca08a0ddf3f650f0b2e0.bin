import java.util.List;
import java.util.DoubleSummaryStatistics;

/** Reconstructed, fictional inputs for this standalone UML example. */
record SampleStaff(String name, double salary) {
    static final List<SampleStaff> ENGINEERS = List.of(
        new SampleStaff("E3", 72000), new SampleStaff("E1", 60000),
        new SampleStaff("E2", 67000));
    static final List<SampleStaff> MANAGERS = List.of(
        new SampleStaff("M2", 93000), new SampleStaff("M1", 84000));

    static List<String> report(List<SampleStaff> rows, ArbitraryStatisticsServiceWrapper service) {
        if (rows.isEmpty()) return List.of();
        DoubleSummaryStatistics stats = rows.stream().mapToDouble(SampleStaff::salary).summaryStatistics();
        service.reportStatistics(stats.getCount(), stats.getMin(), stats.getMax());
        return rows.stream().map(SampleStaff::name).toList();
    }
}
