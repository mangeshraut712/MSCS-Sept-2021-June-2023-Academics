import java.math.BigInteger;
import java.util.Scanner;
import java.io.FileWriter;
import java.io.IOException;

public class ExponentTimings {
    private static final String HEADER_POWERS = "Powers of ";
    private static final String HEADER_TIMINGS = "Time in Nanoseconds for Powers of ";

    public static void main(String[] args) {
        Scanner keyboard = new Scanner(System.in);
        long start, finish;

        try {
            // Input the base number
            System.out.println("Enter the base number to calculate powers:");
            int inputNumber = getValidIntegerInput(keyboard);
            BigInteger baseNumber = BigInteger.valueOf(inputNumber);

            // Input the maximum exponent
            System.out.println("Enter the maximum exponent (must be >= 0):");
            int maxExponent = getValidNonNegativeIntegerInput(keyboard);

            // Display headers
            System.out.printf("%40s\n", HEADER_POWERS + baseNumber);
            System.out.printf("%7s %25s %15s %15s\n", "Power", "Built-In", "myPower1", "myPower2");

            // Prepare to save results to a file
            FileWriter writer = new FileWriter("ExponentResults.txt");
            writer.write(HEADER_POWERS + baseNumber + "\n");
            writer.write(String.format("%7s %25s %15s %15s\n", "Power", "Built-In", "myPower1", "myPower2"));

            long totalBuiltInTime = 0, totalMyPower1Time = 0, totalMyPower2Time = 0;

            // Calculate and display powers
            for (int i = 0; i <= maxExponent; i++) {
                BigInteger builtInPower = baseNumber.pow(i);
                BigInteger myPower1Result = myPow1(baseNumber, i);
                BigInteger myPower2Result = myPow2(baseNumber, i);

                System.out.printf("|%-15s| %-15s| %-15s| %-15s|\n",
                        "|" + baseNumber + "^(" + i + ")|\t",
                        builtInPower.toString(),
                        myPower1Result.toString(),
                        myPower2Result.toString());

                writer.write(String.format("|%-15s| %-15s| %-15s| %-15s|\n",
                        "|" + baseNumber + "^(" + i + ")|\t",
                        builtInPower.toString(),
                        myPower1Result.toString(),
                        myPower2Result.toString()));
            }

            // Display header for timing calculations
            System.out.println();
            System.out.printf("%40s\n", HEADER_TIMINGS + baseNumber);
            System.out.printf("%7s %25s %15s %15s\n", "Power", "Built-In", "myPower1", "myPower2");

            writer.write("\n" + HEADER_TIMINGS + baseNumber + "\n");
            writer.write(String.format("%7s %25s %15s %15s\n", "Power", "Built-In", "myPower1", "myPower2"));

            // Measure and display execution times
            for (int i = 0; i <= maxExponent; i++) {
                start = System.nanoTime();
                baseNumber.pow(i);
                finish = System.nanoTime();
                long builtInTime = finish - start;
                totalBuiltInTime += builtInTime;

                start = System.nanoTime();
                myPow1(baseNumber, i);
                finish = System.nanoTime();
                long myPower1Time = finish - start;
                totalMyPower1Time += myPower1Time;

                start = System.nanoTime();
                myPow2(baseNumber, i);
                finish = System.nanoTime();
                long myPower2Time = finish - start;
                totalMyPower2Time += myPower2Time;

                System.out.printf("|%-15s| %-15s| %-15s| %-15s|\n",
                        "|" + baseNumber + "^(" + i + ")|\t",
                        builtInTime,
                        myPower1Time,
                        myPower2Time);

                writer.write(String.format("|%-15s| %-15s| %-15s| %-15s|\n",
                        "|" + baseNumber + "^(" + i + ")|\t",
                        builtInTime,
                        myPower1Time,
                        myPower2Time));
            }

            // Display summary of average execution times
            System.out.println("\nSummary of Average Execution Times (in Nanoseconds):");
            System.out.printf("%15s: %15d\n", "Built-In", totalBuiltInTime / (maxExponent + 1));
            System.out.printf("%15s: %15d\n", "myPower1", totalMyPower1Time / (maxExponent + 1));
            System.out.printf("%15s: %15d\n", "myPower2", totalMyPower2Time / (maxExponent + 1));

            writer.write("\nSummary of Average Execution Times (in Nanoseconds):\n");
            writer.write(String.format("%15s: %15d\n", "Built-In", totalBuiltInTime / (maxExponent + 1)));
            writer.write(String.format("%15s: %15d\n", "myPower1", totalMyPower1Time / (maxExponent + 1)));
            writer.write(String.format("%15s: %15d\n", "myPower2", totalMyPower2Time / (maxExponent + 1)));

            writer.close();
            System.out.println("\nResults saved to ExponentResults.txt");

        } catch (IOException e) {
            System.err.println("Error writing to file: " + e.getMessage());
        } finally {
            keyboard.close();
        }
    }

    // Iterative power calculation
    public static BigInteger myPow1(BigInteger base, int exponent) {
        BigInteger result = BigInteger.ONE;
        while (exponent > 0) {
            result = result.multiply(base);
            exponent--;
        }
        return result;
    }

    // Recursive power calculation
    public static BigInteger myPow2(BigInteger base, int exponent) {
        if (exponent == 0) {
            return BigInteger.ONE;
        }
        if (exponent % 2 == 0) {
            BigInteger halfPower = myPow2(base, exponent / 2);
            return halfPower.multiply(halfPower);
        } else {
            return myPow2(base, exponent - 1).multiply(base);
        }
    }

    // Helper method to get a valid integer input
    private static int getValidIntegerInput(Scanner scanner) {
        while (!scanner.hasNextInt()) {
            System.out.println("Invalid input. Please enter an integer:");
            scanner.next();
        }
        return scanner.nextInt();
    }

    // Helper method to get a valid non-negative integer input
    private static int getValidNonNegativeIntegerInput(Scanner scanner) {
        int input;
        do {
            input = getValidIntegerInput(scanner);
            if (input < 0) {
                System.out.println("Invalid input. Please enter a non-negative integer:");
            }
        } while (input < 0);
        return input;
    }
}