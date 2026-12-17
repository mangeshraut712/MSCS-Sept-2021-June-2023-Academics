import java.math.BigInteger;
import java.util.Arrays;
import java.util.Random;
import java.util.function.BiFunction;
import java.util.List;

class Check {
    interface Sort { void sort(int[] values, int length); }

    public static void main(String[] args) {
        List<BiFunction<BigInteger, Integer, BigInteger>> powers = List.of(
            exponentTimings::myPow1, exponentTimings::myPow2,
            exponentTimings1::myPow1, exponentTimings1::myPow2);
        for (var power : powers) {
            for (int x = -3; x <= 3; x++) {
                BigInteger base = BigInteger.valueOf(x);
                for (int n = 0; n <= 30; n++)
                    assert power.apply(base, n).equals(base.pow(n));
            }
            try {
                power.apply(BigInteger.TWO, -1);
                throw new AssertionError("negative exponent accepted");
            } catch (ArithmeticException expected) {}
        }
        Random rng = new Random(502);
        for (int n = 0; n <= 100; n++) {
            int[] values = rng.ints(n, -8, 9).toArray();
            int[] expected = values.clone();
            Arrays.sort(expected);
            for (Sort sort : new Sort[]{bubbleSort::bubblesort, insertionSort::insertionsort,
                    mergeSort::mergesort, quicksort::quicksort, heapSort::heapsort}) {
                int[] copy = values.clone();
                sort.sort(copy, n);
                assert Arrays.equals(copy, expected);
            }
        }
        Heap heap = new Heap(0);
        heap.insert(5);
        heap.insert(-1);
        assert heap.min() == -1;
        heap.deletemin();
        assert heap.min() == 5;
        Queue queue = new Queue();
        for (int j = 0; j < 2; j++) {
            for (int i = 0; i < 20; i++) queue.enqueue(i);
            for (int i = 0; i < 20; i++) assert queue.dequeue() == i;
            assert queue.empty();
        }
        BST tree = new BST();
        assert tree.height() == -1;
        for (int i : new int[]{4,2,6,5,5}) tree.insert(i);
        assert tree.height() == 2 && tree.min() == 2;
        tree.delete_from_tree(4);
        assert !tree.find(4) && tree.find(5) && tree.height() == 1;
    }
}
