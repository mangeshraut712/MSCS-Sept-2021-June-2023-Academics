import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.SocketTimeoutException;
import java.util.Scanner;

public class Client {
    private static final String DEFAULT_SERVER_ADDRESS = "localhost";
    private static final int DEFAULT_SERVER_PORT = 12345;
    private static final int CONNECT_TIMEOUT_MS = 5000;
    private static final int READ_TIMEOUT_MS = 30000;

    public static void main(String[] args) {
        String serverAddress = resolveServerAddress(args);
        int serverPort = resolveServerPort(args);

        try (Socket socket = new Socket()) {
            socket.connect(new InetSocketAddress(serverAddress, serverPort), CONNECT_TIMEOUT_MS);
            socket.setSoTimeout(READ_TIMEOUT_MS);

            try (BufferedReader in = new BufferedReader(new InputStreamReader(socket.getInputStream()));
                    PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
                    Scanner scanner = new Scanner(System.in)) {

                System.out.printf("Connected to %s:%d. Type your input (type 'exit' to quit):%n", serverAddress, serverPort);

                while (true) {
                    System.out.print("Input: ");
                    String userInput = scanner.nextLine().trim();

                    if (userInput.isEmpty()) {
                        System.out.println("Please enter a non-empty input.");
                        continue;
                    }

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
                }
            }
        } catch (SocketTimeoutException e) {
            System.err.println("Connection timed out. Check server availability.");
        } catch (IOException e) {
            System.err.println("Client error: " + e.getMessage());
        }
    }

    private static String resolveServerAddress(String[] args) {
        for (String arg : args) {
            if (arg.startsWith("--host=")) {
                return arg.substring("--host=".length()).trim();
            }
        }

        String envHost = System.getenv("SERVER_HOST");
        if (envHost != null && !envHost.trim().isEmpty()) {
            return envHost.trim();
        }
        return DEFAULT_SERVER_ADDRESS;
    }

    private static int resolveServerPort(String[] args) {
        int fallback = parseInt(System.getenv("SERVER_PORT"), DEFAULT_SERVER_PORT);
        for (String arg : args) {
            if (arg.startsWith("--port=")) {
                return parseInt(arg.substring("--port=".length()), fallback);
            }
        }
        return fallback;
    }

    private static int parseInt(String value, int fallback) {
        if (value == null || value.trim().isEmpty()) {
            return fallback;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException ex) {
            return fallback;
        }
    }
}
