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
		Engineers engineers = new Engineers(name, salary, bonus);
		Managers managers = new Managers(name, salary, bonus);
		List<String> engineerDetails = engineers.engineersReport(arbitraryStatisticsServiceWrapper);
		List<String> bubbleSortEngineerDetails = sorts.bubbleSort(engineerDetails);
		List<String> shellSortEngineerDetails = sorts.shellSort(engineerDetails);
		List<String> heapSortEngineerDetails = sorts.heapSort(engineerDetails);
        if (!bubbleSortEngineerDetails.equals(shellSortEngineerDetails)
                || !shellSortEngineerDetails.equals(heapSortEngineerDetails))
            throw new IllegalStateException("Sorting strategies disagree");
        System.out.println("Sample engineer IDs " + heapSortEngineerDetails);

		List<String> managersDetails = managers.managersReport(arbitraryStatisticsServiceWrapper);
		List<String> bubbleSortManagersDetails = sorts.bubbleSort(managersDetails);
		List<String> shellSortManagersDetails = sorts.shellSort(managersDetails);
		List<String> heapSortManagersDetails = sorts.heapSort(managersDetails);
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