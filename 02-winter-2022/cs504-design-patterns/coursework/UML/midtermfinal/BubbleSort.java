import java.util.List;

public class BubbleSort implements Sorting {
    @Override
    public List<Double> sort(List<Double> amounts) {
        return new Sorts().bubbleSort(amounts);
    }
}
