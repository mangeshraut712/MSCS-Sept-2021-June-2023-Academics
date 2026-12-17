import java.util.List;

public class Corporation {

	Sorts sorts = new Sorts();
	private String name;
	private Double bonus;
	private Double salary;

	public Corporation(String name, Double bonus, Double salary) {
		this.name = name;
		this.bonus = bonus;
		this.salary = salary;
	}

	public void start(ArbitraryStatisticsServiceWrapper arbitraryStatisticsServiceWrapper) {
		ArbitraryStatisticsServiceFactory arbitraryStatisticsServiceFactory = new ArbitraryStatisticsServiceFactory(
				arbitraryStatisticsServiceWrapper);

		Employees engineers = arbitraryStatisticsServiceFactory.create("EngineerData");
		List<String> employeesEngineers = engineers.readEmployeesData();
		List<String> bubbleSortEngineerDetails = sorts.bubbleSort(employeesEngineers);
		List<String> shellSortEngineerDetails = sorts.shellSort(employeesEngineers);
		List<String> heapSortEngineerDetails = sorts.heapSort(employeesEngineers);
        if (!bubbleSortEngineerDetails.equals(shellSortEngineerDetails)
                || !shellSortEngineerDetails.equals(heapSortEngineerDetails))
            throw new IllegalStateException("Sorting strategies disagree");
        System.out.println("Sample engineer IDs " + heapSortEngineerDetails);
		Employees managers = arbitraryStatisticsServiceFactory.create("ManagerData");
		List<String> employeesManagers = managers.readEmployeesData();
		List<String> bubbleSortManagersDetails = sorts.bubbleSort(employeesManagers);
		List<String> shellSortManagersDetails = sorts.shellSort(employeesManagers);
		List<String> heapSortManagersDetails = sorts.heapSort(employeesManagers);
        if (!bubbleSortManagersDetails.equals(shellSortManagersDetails)
                || !shellSortManagersDetails.equals(heapSortManagersDetails))
            throw new IllegalStateException("Sorting strategies disagree");
        System.out.println("Sample manager IDs " + heapSortManagersDetails);

	}

	public static void main(String args[]) {
		Corporation corporation = new Corporation(null, null, null);
		corporation.start(ArbitraryStatisticsServiceWrapper.getInstance());
	}

}