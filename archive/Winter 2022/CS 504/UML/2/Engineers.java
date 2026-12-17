import java.util.List;

public class Engineers implements Employees {
	ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper;

	public Engineers(ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper) {
		this.arbitraryStatisticsServiceWrapper = arbitraryStatisticsServiceWrapper;
	}

	public List<String> engineersReport() {
		return SampleStaff.report(SampleStaff.ENGINEERS, arbitraryStatisticsServiceWrapper);

	}

	@Override
	public List<String> readEmployeesData() {
		return engineersReport();
	}
}
