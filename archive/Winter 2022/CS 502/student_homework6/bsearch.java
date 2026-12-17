import java.util.Scanner;

// Runnable version of the binary search in hw6_reflect.txt.
public class bsearch {
    private static final String ALPHABET = " !.abcdefghijklmnopqrstuvwxyz";

    private static String answer(Scanner input, String prompt) {
        while (true) {
            System.out.println(prompt + " (y/n, ! to finish)");
            if (!input.hasNextLine()) return "!";
            String reply = input.nextLine().trim();
            if (reply.equals("!") || reply.equals("y") || reply.equals("n")) return reply;
            System.out.println("Wrong input");
        }
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        StringBuilder message = new StringBuilder();
        typing:
        while (true) {
            int low = 0, high = ALPHABET.length() - 1;
            while (low < high) {
                int mid = (low + high) / 2;
                String reply = answer(input, "Is your letter between '" + ALPHABET.charAt(low)
                        + "' and '" + ALPHABET.charAt(mid) + "' inclusive?");
                if (reply.equals("!")) break typing;
                if (reply.equals("y")) high = mid;
                else low = mid + 1;
            }
            char candidate = ALPHABET.charAt(low);
            String reply = answer(input, "Is your letter '" + candidate + "'?");
            if (reply.equals("!")) break;
            if (reply.equals("y")) message.append(candidate);
        }
        System.out.println("You typed:\n" + message);
    }
}
