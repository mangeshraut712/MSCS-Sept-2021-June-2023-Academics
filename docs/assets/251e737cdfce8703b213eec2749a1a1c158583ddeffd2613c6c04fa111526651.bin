import java.util.List;

public class Managers implements Employees {
	ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper;

	public Managers(ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper) {
		this.arbitraryStatisticsServiceWrapper = arbitraryStatisticsServiceWrapper;
	}

	public List<String> managersReport() {
		return SampleStaff.report(SampleStaff.MANAGERS, arbitraryStatisticsServiceWrapper);

	}

	@Override
	public List<String> readEmployeesData() {
		return managersReport();
	}
}
