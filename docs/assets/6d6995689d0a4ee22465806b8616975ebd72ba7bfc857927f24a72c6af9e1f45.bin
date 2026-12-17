// Reconstruction from Week8Meet_Template.docx.
import java.util.*;

public class Meeting8 {
    enum Event { RIDE, WATCH, SHOP, FOOD, EXIT }

    static int[] sort(int[] input, boolean insertion) {
        int[] a = input.clone();
        for (int i = 0; i < a.length - 1; i++) {
            if (insertion) {
                int key = a[i+1], j = i;
                while (j >= 0 && a[j] > key) {
                    a[j+1] = a[j];
                    j--;
                }
                a[j+1] = key;
            } else {
                int min = i;
                for (int j = i+1; j < a.length; j++)
                    if (a[j] < a[min]) min = j;
                int tmp = a[i];
                a[i] = a[min];
                a[min] = tmp;
            }
            System.out.println((insertion ? "Insertion " : "Selection ") + Arrays.toString(a));
        }
        return a;
    }

    // Count probes for successful queries on the sorted sequence 0 through 99.
    static int probes(int target, boolean binary) {
        int lo = 0, hi = 99, count = 0;
        while (lo <= hi) {
            int mid = binary ? (lo + hi)/2 : lo;
            count++;
            if (mid == target) return count;
            if (mid < target) lo = mid + 1;
            else hi = mid - 1;
        }
        throw new IllegalArgumentException("Target absent");
    }

    public static void main(String[] args) {
        List<Event> agenda = new LinkedList<>();
        int attempts = 0;
        for (String task : List.of("RIDE","WATCH","SHOP","INVALID","FOOD","EXIT")) {
            try { agenda.add(Event.valueOf(task)); }
            catch (IllegalArgumentException badEvent) { System.out.println("Skipped " + task); }
            finally { attempts++; }
        }
        assert attempts == 6 && agenda.equals(List.of(Event.values()));
        for (boolean binary : new boolean[]{false, true}) {
            int[] data = {5,9,7,3,6,1,4,2,8};
            int[] result = sort(data, binary);
            Arrays.sort(data);
            assert Arrays.equals(result, data);
            IntSummaryStatistics stats = new IntSummaryStatistics();
            for (int target = 0; target < 100; target++) stats.accept(probes(target, binary));
            System.out.println((binary ? "Binary " : "Linear ") + stats);
            assert stats.getMin() == 1 && stats.getMax() == (binary ? 7 : 100);
            assert stats.getSum() == (binary ? 580 : 5050);
        }
    }
}
