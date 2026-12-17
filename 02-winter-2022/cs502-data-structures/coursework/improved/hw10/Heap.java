import java.util.Arrays;
import java.util.NoSuchElementException;

class Heap {
    private int[] keys;
    private int size;

    Heap(int capacity) { keys = new int[capacity]; }
    boolean empty() { return size == 0; }
    int min() {
        if (empty()) throw new NoSuchElementException();
        return keys[0];
    }

    void insert(int key) {
        if (size == keys.length) keys = Arrays.copyOf(keys, Math.max(1, size * 2));
        int i = size++;
        while (i > 0 && keys[(i-1)/2] > key) {
            keys[i] = keys[(i-1)/2];
            i = (i-1)/2;
        }
        keys[i] = key;
    }

    void deletemin() {
        if (empty()) throw new NoSuchElementException();
        int tail = keys[--size], i = 0;
        while (i < size / 2) {
            int child = 2*i + 1;
            if (child+1 < size && keys[child+1] < keys[child]) child++;
            if (keys[child] >= tail) break;
            keys[i] = keys[child];
            i = child;
        }
        keys[i] = tail;
    }

    static void sort(int[] a, int n) {
        Heap heap = new Heap(n);
        for (int k = 0; k < n; k++) heap.insert(a[k]);
        for (int k = 0; k < n; k++) {
            a[k] = heap.min();
            heap.deletemin();
        }
    }
}
