import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;

public final class Josephus {
    static List<Integer> order(int n, int step) {
        if (n < 1 || step < 1) throw new IllegalArgumentException();
        var queue = new ArrayDeque<Integer>();
        for (int i = 0; i < n; i++) queue.addLast(i);
        var result = new ArrayList<Integer>();
        while (!queue.isEmpty()) {
            int moves = (step - 1) % queue.size();
            for (int i = 0; i < moves; i++) queue.addLast(queue.removeFirst());
            result.add(queue.removeFirst());
        }
        return result;
    }

    static int survivor(int n, int step) {
        if (n < 1 || step < 1) throw new IllegalArgumentException();
        long last = 0;
        for (long size = 2; size <= n; size++) last = (last + step) % size;
        return (int) last;
    }

    public static void main(String[] args) {
        assert order(5, 2).equals(List.of(1, 3, 0, 4, 2));
        for (int n = 1; n <= 100; n++) {
            for (int step : new int[]{1, 2, 7, 31, Integer.MAX_VALUE}) {
                var ids = order(n, step);
                assert ids.get(n - 1) == survivor(n, step);
                assert ids.stream().distinct().count() == n;
            }
        }
        System.out.println(order(5, 2));
    }
}
