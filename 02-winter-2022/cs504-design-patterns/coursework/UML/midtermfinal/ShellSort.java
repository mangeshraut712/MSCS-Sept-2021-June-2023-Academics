import java.util.List;

public class ShellSort implements Sorting {
    @Override
    public List<Double> sort(List<Double> amounts) {
        return new Sorts().shellSort(amounts);
    }
}
