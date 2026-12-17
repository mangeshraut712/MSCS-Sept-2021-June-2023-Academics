import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.PriorityQueue;

/** Ascending copies. The caller retains the original employee order. */
public class Sorts {
    public <T extends Comparable<? super T>> ArrayList<T> bubbleSort(List<T> input) {
        ArrayList<T> data = new ArrayList<>(input);
        for (int end = data.size() - 1; end > 0; end--) {
            boolean swapped = false;
            for (int i = 0; i < end; i++) {
                if (data.get(i).compareTo(data.get(i + 1)) > 0) {
                    Collections.swap(data, i, i + 1);
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        return data;
    }

    public <T extends Comparable<? super T>> ArrayList<T> heapSort(List<T> input) {
        PriorityQueue<T> heap = new PriorityQueue<>(input);
        ArrayList<T> data = new ArrayList<>(input.size());
        while (!heap.isEmpty()) data.add(heap.remove());
        return data;
    }

    public <T extends Comparable<? super T>> ArrayList<T> shellSort(List<T> input) {
        ArrayList<T> data = new ArrayList<>(input);
        for (int gap = data.size() / 2; gap > 0; gap /= 2) {
            for (int i = gap; i < data.size(); i++) {
                T item = data.get(i);
                int j = i;
                while (j >= gap && data.get(j - gap).compareTo(item) > 0) {
                    data.set(j, data.get(j - gap));
                    j -= gap;
                }
                data.set(j, item);
            }
        }
        return data;
    }
}
