import java.io.IOException;

public class Corporation {

	Employee employee = new Employee("P1", 100000.00, 1000.00);
	Engineers engineer = new Engineers("E1", 10000.00, 1000.00);
	Managers manager = new Managers("M1", 50000.00, 2500.00);

	public void start(ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper) {
		java.util.List<Double> pay = java.util.List.of(employee.bonusCalculation(), engineer.bonusCalculation(), manager.bonusCalculation());
		pay = new SortingFactory().create("HeapSort").sort(pay);
		arbitraryStatisticsServiceWrapper.reportStatistics(pay.size(), pay.get(0), pay.get(pay.size() - 1));
	}

	public static void main(String[] args) throws IOException {
		Corporation corporation = new Corporation();
		corporation.start(ArbitraryStatisticsServiceWrapper.getInstance());
	}

}
