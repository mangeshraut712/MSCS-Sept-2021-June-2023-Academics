import java.util.Scanner;

public class ScannerWrapper {
    private static final ScannerWrapper INSTANCE = new ScannerWrapper(new Scanner(System.in));
    private final Scanner scanner;

    ScannerWrapper(Scanner scanner) {
        this.scanner = scanner;
    }

    public static ScannerWrapper getInstance() {
        return INSTANCE;
    }

    public String nextLine() {
        return scanner.nextLine();
    }
}
