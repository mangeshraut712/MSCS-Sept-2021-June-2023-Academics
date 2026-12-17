import java.io.*;
import java.net.*;
import java.util.Scanner;

public class Client {
    private static final int SERVER_PORT = 12345;

    public static void main(String[] args) throws IOException {
        try (Socket socket = new Socket(InetAddress.getLoopbackAddress(), args.length == 0 ? SERVER_PORT : Integer.parseInt(args[0]));
             BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
             PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
             Scanner scanner = new Scanner(System.in)) {

            System.out.println("Connected to the server. Type your input (type 'exit' to quit):");

            String userInput;
            while (true) {
                System.out.print("Input: ");
                if (!scanner.hasNextLine()) break;
                userInput = scanner.nextLine();

                if ("exit".equalsIgnoreCase(userInput)) {
                    System.out.println("Exiting...");
                    break;
                }

                out.println(userInput);

                System.out.println("Processed output from server:");
                String serverResponse;
                while ((serverResponse = in.readLine()) != null && !serverResponse.isEmpty()) {
                    System.out.println(serverResponse);
                }
                if (serverResponse == null) {
                    throw new EOFException("Server disconnected before completing the response");
                }
            }
        }
    }
}
