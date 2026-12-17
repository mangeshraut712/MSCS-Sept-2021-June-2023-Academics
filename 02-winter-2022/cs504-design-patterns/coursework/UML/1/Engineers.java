import java.util.List;

public class Engineers extends Corporation {

	public Engineers(String name, Double salary, Double bonus) {
		super(name, salary, bonus);

	}

	public List<String> engineersReport(ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper) {
		return SampleStaff.report(SampleStaff.ENGINEERS, arbitraryStatisticsServiceWrapper);

	}
}
