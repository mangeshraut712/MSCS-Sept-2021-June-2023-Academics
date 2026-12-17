package advancedhotelsimulation.carwash;

import java.util.Scanner;

// A new one-card loyalty exercise. All amounts are fictional whole units.
public final class Main {
    private static long balance;
    private static int points;

    public static void run(Scanner input) {
        while (true) {
            System.out.println("1 Add 120 | 2 Buy wash | 3 Redeem 100 points | 0 Return");
            switch (input.next()) {
                case "1" -> balance += 120;
                case "2" -> {
                    if (balance < 120) System.out.println("Insufficient funds");
                    else {
                        balance -= 120;
                        points += 10;
                        System.out.println("Wash paid");
                    }
                }
                case "3" -> {
                    if (points < 100) System.out.println("Need 100 points");
                    else {
                        points -= 100;
                        System.out.println("Free wash");
                    }
                }
                case "0" -> { return; }
                default -> System.out.println("Unknown option");
            }
            System.out.println("Balance " + balance + " points " + points);
        }
    }
}
