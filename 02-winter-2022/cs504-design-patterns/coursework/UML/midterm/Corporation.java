import java.util.ArrayList;


public abstract class Corporation implements ArbitraryStatisticsService{
        String name;
        Double salary, bonus;
    public Corporation(String name, Double salary, Double bonus) {
        this.name = name;
        this.salary = salary;
        this.bonus = bonus;
    }
    public ArrayList<Double> bubbleSort(Double... amounts) {
        return new Sorts().bubbleSort(java.util.Arrays.asList(amounts));
    }

    public ArrayList<Double> heapSort(Double... amounts) {
        return new Sorts().heapSort(java.util.Arrays.asList(amounts));
    }

    public ArrayList<Double> ShellSort(Double... amounts) {
        return new Sorts().shellSort(java.util.Arrays.asList(amounts));
    }

    public void reportStatistics(double people, double minimum, double maximum) {
        System.out.printf("People %.0f, minimum %.2f, maximum %.2f%n", people, minimum, maximum);
    }

    public abstract Double calculateBonus();
}
