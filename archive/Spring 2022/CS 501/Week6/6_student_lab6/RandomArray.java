import java.util.Locale;
import java.util.Random;

public class RandomArray {
	Random rd = new Random();

	public void zeroandoneArray(int[] array0to1) {
		long total1 = 0;
		for (int i = 0; i < array0to1.length; i++) {
			array0to1[i] = rd.nextInt(1, 3) - 1;
			total1 += array0to1[i];
			System.out.println(array0to1[i]);
		}

		printAverage("first", total1, array0to1.length);
	}

	public void diceArray(int[] dicearray) {
		long total2 = 0;
		for (int i = 0; i < dicearray.length; i++) {
			dicearray[i] = rd.nextInt(1, 7);
			total2 += dicearray[i];
			System.out.println(dicearray[i]);
		}
		printAverage("second", total2, dicearray.length);
	}

	public int[] twodiceArray(int[][] twodicearray) {
		int[] sum = new int[twodicearray.length];
		for (int row = 0; row < twodicearray.length; row++) {
			for (int col = 0; col < 2; col++) {
				twodicearray[row][col] = rd.nextInt(1, 7);

			}
			sum[row] = twodicearray[row][0] + twodicearray[row][1];

		}
		long total3 = 0;
		for (int i = 0; i < sum.length; i++) {
			total3 += sum[i];
			System.out.println(sum[i]);
		}
		printAverage("third", total3, sum.length);
		return sum;
	}

	private void printAverage(String label, long total, int count) {
		String average = count == 0 ? "N/A" : String.format(Locale.ROOT, "%.2f", (double) total / count);
		System.out.printf("Average of %s array: %s%n", label, average);
	}

	public void histogram(int[] sum) {
		int[] tally = new int[11];
		// print star histogram
		for (int sumtally : sum) {
			tally[sumtally - 2]++;
		}
		for (int i = 0; i < tally.length; i++) {
			// Each star represents one roll with this sum.
			System.out.print((i + 2) + ": ");
			for (int j = 0; j < tally[i]; j++) {
				System.out.print("*");
			}
			System.out.println();
		}
	}

}
