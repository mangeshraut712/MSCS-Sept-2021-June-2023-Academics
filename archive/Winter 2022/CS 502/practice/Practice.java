import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.math.BigInteger;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Random;

/** Supplemental worked exercises based on the CS 502 code. */
class Practice {
    static void midterm() {
        BigInteger three = BigInteger.valueOf(3);
        assert exponentTimings.myPow2(three, 13).intValueExact() == 1594323;
        int[] equal = new int[20000];
        Arrays.fill(equal, 7);
        quicksort.quicksort(equal, equal.length);
        assert Arrays.stream(equal).allMatch(x -> x == 7);
        Random random = new Random(502);
        quicksort.RAND.setSeed(502);
        for (int n = 1; n <= 500; n++) {
            int[] a = random.ints(n, -3, 4).toArray();
            int[] expected = a.clone();
            Arrays.sort(expected, 0, n-1);
            quicksort.quicksort(a, n-1);
            assert Arrays.equals(a, expected);
        }
        System.out.println("Midterm practice passed");
    }

    static String eliminationOrder(int n, int step) {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        PrintStream previous = System.out;
        try (PrintStream capture = new PrintStream(bytes)) {
            System.setOut(capture);
            Josephus.Josephus(n, step);
        } finally {
            System.setOut(previous);
        }
        return bytes.toString().trim();
    }

    static int count(Node node) {
        return node == null ? 0 : 1 + count(node.left) + count(node.right);
    }

    static void finalPractice() {
        assert eliminationOrder(7,3).equals("2 5 1 6 4 0 3");
        for (int n = 1; n <= 40; n++) {
            for (int step : new int[]{1,2,3,17,Integer.MAX_VALUE}) {
                String[] order = eliminationOrder(n,step).split(" ");
                assert order.length == n;
                int survivor = 0;
                for (int size = 1; size <= n; size++)
                    survivor = (int)(((long)survivor + step) % size);
                assert Integer.parseInt(order[n-1]) == survivor;
                // Index directly into the remaining IDs instead of rotating a queue.
                ArrayList<Integer> remaining = new ArrayList<>();
                for (int i = 0; i < n; i++) remaining.add(i);
                int cursor = 0;
                for (String id : order) {
                    cursor = (int) ((cursor + (long) step - 1) % remaining.size());
                    int expected = remaining.remove(cursor);
                    assert Integer.parseInt(id) == expected;
                }
            }
        }
        BSTTester.RAND.setSeed(502);
        BST randomTree = BSTTester.randomTree(2048);
        assert count(randomTree.getRoot()) == 2048;
        for (int i = 0; i < 2048; i++) assert randomTree.find(i);
        BST tree = new BST();
        Heap heap = new Heap(0);
        for (int key : new int[]{6,4,1,10,8,5,12,4}) {
            tree.insert(key);
            heap.insert(key);
        }
        assert tree.height() == 2 && count(tree.getRoot()) == 7;
        tree.delete_from_tree(6);
        assert tree.getRoot().value == 8 && !tree.find(6);
        for (int expected : new int[]{1,4,4,5,6,8,10,12}) {
            assert !heap.empty() && heap.min() == expected;
            heap.deletemin();
        }
        assert heap.empty();
        System.out.println("Final practice passed");
    }

    public static void main(String[] args) {
        midterm();
        finalPractice();
    }
}
