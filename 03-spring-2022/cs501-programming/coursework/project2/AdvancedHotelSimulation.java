import advancedhotelsimulation.carwash.Main;
import java.util.Scanner;
import advancedhotelsimulation.hotel.HotelTester;

public class AdvancedHotelSimulation {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int choice;
        do {
            System.out.println("\n*** Welcome to Advanced Hotel Simulation ***");
            System.out.println("1. Hotel Room Services");
            System.out.println("2. Carwash Services");
            System.out.println("3. Exit");
            System.out.print("Enter your choice: ");
            choice = scanner.nextInt();

            switch (choice) {
                case 1:
                    HotelTester.run(scanner);
                    break;
                case 2:
                    Main.run(scanner);
                    break;
                case 3:
                    System.out.println("Thank you for using Advanced Hotel Simulation. Goodbye!");
                    break;
                default:
                    System.out.println("Invalid choice. Please try again.");
            }
        } while (choice != 3);

        scanner.close();
    }
}