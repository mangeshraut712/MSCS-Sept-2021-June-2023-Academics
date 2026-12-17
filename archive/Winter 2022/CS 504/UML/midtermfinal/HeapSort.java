import java.util.List;

public class HeapSort implements Sorting {
    @Override
    public List<Double> sort(List<Double> amounts) {
        return new Sorts().heapSort(amounts);
    }
}
