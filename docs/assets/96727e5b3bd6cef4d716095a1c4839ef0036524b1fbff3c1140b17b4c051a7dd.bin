import java.util.Arrays;

/** Corrected CS 521 final Q3(b) study solution. The archived listing is unchanged. */
public final class HeavyHitters {
    private HeavyHitters() {}

    /** Return every distinct value occurring at least n/2 times, in increasing order. */
    public static int[] find(int[] values) {
        int[] sorted = values.clone();
        Arrays.sort(sorted);
        int[] hits = new int[2];
        int count = 0;
        for (int start = 0; start < sorted.length; ) {
            int end = start + 1;
            while (end < sorted.length && sorted[end] == sorted[start]) {
                end++;
            }
            if (2L * (end - start) >= sorted.length) {
                hits[count++] = sorted[start];
            }
            start = end;
        }
        return Arrays.copyOf(hits, count);
    }

    public static void main(String[] args) {
        int[] values = Arrays.stream(args).mapToInt(Integer::parseInt).toArray();
        System.out.println(Arrays.toString(find(values)));
    }
}
