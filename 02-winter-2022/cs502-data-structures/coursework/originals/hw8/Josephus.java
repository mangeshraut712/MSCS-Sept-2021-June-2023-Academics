import java.util.Scanner;

// Java code for Josephus Problem

public class Josephus {

	public static void Josephus(int n, int m) {
		if (m <= 0) {
			throw new IllegalArgumentException("Elimination step must be positive");
		}
		if (n < 0) {
			throw new IllegalArgumentException("Number of people must be nonnegative");
		}
		Queue queue = new Queue();
		for (int i = 0; i < n; i++) {
			queue.enqueue(i);
		}
		for (int remaining = n; remaining > 0; remaining--) {
			// A complete trip around the queue leaves it unchanged.
			int rotations = (m - 1) % remaining;
			for (int i = 0; i < rotations; ++i) queue.enqueue(queue.dequeue());
			System.out.print(queue.dequeue() + " ");
		}
	}

	// Driver code
	public static void main(String[] args) {
		Scanner scanner = new Scanner(System.in);
		System.out.println("Enter Number of People (N):");
		if (!scanner.hasNextInt()) {
			System.err.println("Expected an integer for the number of people");
			return;
		}
		int n = scanner.nextInt();
		if (n < 0) {
			System.err.println("Number of people must be nonnegative");
			return;
		}
		System.out.println("Enter Person to Eliminate (M):");
		if (!scanner.hasNextInt()) {
			System.err.println("Expected an integer for the elimination step");
			return;
		}
		int m = scanner.nextInt();
		if (m <= 0) {
			System.err.println("Elimination step must be positive");
			return;
		}
		System.out.println("Order Eliminated: ");
		Josephus(n, m);

	}
}
