public class ArbitraryStatisticsServiceWrapper {

	private ArbitraryStatisticsServiceWrapper() {
	}

	public static ArbitraryStatisticsServiceWrapper getInstance() {
		return new ArbitraryStatisticsServiceWrapper();
	}

	public void reportStatistics(double amountOfPeople, double minSalary, double maxSalary) {
		System.out.printf("People %.0f, minimum %.2f, maximum %.2f%n", amountOfPeople, minSalary, maxSalary);

	}

}
