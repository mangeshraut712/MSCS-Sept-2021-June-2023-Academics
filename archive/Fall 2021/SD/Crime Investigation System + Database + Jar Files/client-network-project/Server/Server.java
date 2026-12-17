import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.PrintWriter;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

public class Server {
    private final ServerConfig config;
    private final ExecutorService clientHandlerPool;

    public Server(ServerConfig config) {
        this.config = config;
        AtomicInteger workerCounter = new AtomicInteger(1);
        this.clientHandlerPool = Executors.newFixedThreadPool(
                config.getMaxClients(),
                runnable -> {
                    Thread t = new Thread(runnable);
                    t.setName("client-handler-" + workerCounter.getAndIncrement());
                    return t;
                });
    }

    public static void main(String[] args) {
        ServerConfig config = ServerConfig.fromArgs(args);
        new Server(config).start();
    }

    public void start() {
        System.out.println("Server is starting...");
        Runtime.getRuntime().addShutdownHook(new Thread(clientHandlerPool::shutdownNow));

        try (ServerSocket serverSocket = new ServerSocket(config.getPort())) {
            System.out.printf("Server is running on port %d (max clients: %d)%n", config.getPort(), config.getMaxClients());

            while (!clientHandlerPool.isShutdown()) {
                Socket clientSocket = serverSocket.accept();
                System.out.println("New client connected: " + clientSocket.getInetAddress());
                clientHandlerPool.execute(new ClientHandler(clientSocket));
            }
        } catch (IOException e) {
            System.err.println("Server error: " + e.getMessage());
        } finally {
            clientHandlerPool.shutdownNow();
        }
    }

    private static class ClientHandler implements Runnable {
        private final Socket clientSocket;

        ClientHandler(Socket clientSocket) {
            this.clientSocket = clientSocket;
        }

        @Override
        public void run() {
            try (BufferedReader in = new BufferedReader(new InputStreamReader(clientSocket.getInputStream()));
                    PrintWriter out = new PrintWriter(clientSocket.getOutputStream(), true)) {

                String inputLine;
                MasterControl masterControl = new MasterControl();
                while ((inputLine = in.readLine()) != null) {
                    String trimmed = inputLine.trim();
                    if (trimmed.isEmpty()) {
                        out.println();
                        continue;
                    }

                    System.out.println("Received: " + trimmed);
                    List<String> processedLines = masterControl.start(List.of(trimmed));
                    for (String line : processedLines) {
                        out.println(line);
                    }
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
