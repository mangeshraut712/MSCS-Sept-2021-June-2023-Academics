import java.io.*;
import java.net.*;
import java.util.concurrent.*;
import java.util.List;
import java.util.ArrayList;

public class Server {
    private static final int PORT = 12345;
    private static ExecutorService clientHandlerPool = Executors.newFixedThreadPool(10);

    public static void main(String[] args) throws IOException {
        System.out.println("Server is starting...");
        try (ServerSocket serverSocket = new ServerSocket(args.length == 0 ? PORT : Integer.parseInt(args[0]), 50, InetAddress.getLoopbackAddress())) {
            System.out.println("Server is running on port " + serverSocket.getLocalPort());

            while (true) {
                Socket clientSocket = serverSocket.accept();
                System.out.println("New client connected: " + clientSocket.getInetAddress());
                clientHandlerPool.execute(new ClientHandler(clientSocket));
            }
        } finally {
            clientHandlerPool.shutdown();
        }
    }

    private static class ClientHandler implements Runnable {
        private Socket clientSocket;

        public ClientHandler(Socket clientSocket) {
            this.clientSocket = clientSocket;
        }

        @Override
        public void run() {
            try (BufferedReader in = new BufferedReader(new InputStreamReader(clientSocket.getInputStream()));
                 PrintWriter out = new PrintWriter(clientSocket.getOutputStream(), true)) {

                String inputLine;
                MasterControl masterControl = new MasterControl();
                while ((inputLine = in.readLine()) != null) {
                    inputLine = inputLine.strip();
                    if (inputLine.isEmpty()) {
                        out.println();
                        continue;
                    }
                    List<String> processedLines = masterControl.start(new ArrayList<>(List.of(inputLine)));
                    for (String line : processedLines) {
                        out.println(line);
                    }
                    // A blank line terminates one response on a persistent connection.
                    out.println();
                }
            } catch (IOException e) {
                System.err.println("Client connection error: " + e.getMessage());
            } finally {
                try {
                    clientSocket.close();
                } catch (IOException e) {
                    System.err.println("Error closing client socket: " + e.getMessage());
                }
            }
        }
    }
}
