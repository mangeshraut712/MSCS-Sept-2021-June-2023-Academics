import java.util.Random;

class Sorts {
    static final Random RAND = new Random(502);

    static void swap(int[] a, int i, int j) {
        int tmp = a[i];
        a[i] = a[j];
        a[j] = tmp;
    }

    static void bubble(int[] a, int n) {
        while (n > 1) {
            int last = 0;
            for (int i = 1; i < n; i++) {
                if (a[i-1] > a[i]) {
                    swap(a, i-1, i);
                    last = i;
                }
            }
            n = last;
        }
    }

    static void insertion(int[] a, int n) {
        for (int i = 1; i < n; i++) {
            int value = a[i], j = i;
            while (j > 0 && a[j-1] > value) {
                a[j] = a[j-1];
                j--;
            }
            a[j] = value;
        }
    }

    static void merge(int[] a, int n) {
        int[] buffer = new int[n];
        for (long width = 1; width < n; width *= 2) {
            for (long start = 0; start + width < n; start += 2 * width) {
                int lo = (int) start, mid = (int) (start + width);
                int hi = (int) Math.min(n, start + 2 * width);
                int i = lo, j = mid;
                for (int k = lo; k < hi; k++)
                    buffer[k] = j == hi || (i < mid && a[i] <= a[j]) ? a[i++] : a[j++];
                System.arraycopy(buffer, lo, a, lo, hi - lo);
            }
        }
    }

    static void quicksort(int[] a, int n) { partition(a, 0, n); }

    private static void partition(int[] a, int lo, int hi) {
        while (hi - lo > 1) {
            int pivot = a[RAND.nextInt(lo, hi)];
            int left = lo, right = hi, cursor = lo;
            // Only [cursor, right) still needs classification.
            while (cursor < right) {
                if (a[cursor] < pivot) swap(a, cursor++, left++);
                else if (a[cursor] > pivot) swap(a, cursor, --right);
                else cursor++;
            }
            if (left - lo < hi - right) {
                partition(a, lo, left);
                lo = right;
            } else {
                partition(a, right, hi);
                hi = left;
            }
        }
    }
}
