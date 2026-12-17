package advancedhotelsimulation.hotel;

import java.util.Scanner;

// A new single-room exercise for the archived launcher.
public final class HotelTester {
    private static boolean booked;
    private static long bill;

    public static void run(Scanner input) {
        while (true) {
            System.out.println("1 Book room (1000) | 2 Add pasta (30) | 3 Check out | 6 Return");
            switch (input.next()) {
                case "1" -> {
                    if (booked) System.out.println("Room occupied");
                    else {
                        booked = true;
                        bill = 1000;
                        System.out.println("Booked");
                    }
                }
                case "2" -> {
                    if (booked) bill += 30;
                    else System.out.println("Book first");
                }
                case "3" -> {
                    if (booked) {
                        System.out.println("Total " + bill);
                        booked = false;
                        bill = 0;
                    } else System.out.println("Room empty");
                }
                case "6" -> { return; }
                default -> System.out.println("Unknown option");
            }
        }
    }
}
