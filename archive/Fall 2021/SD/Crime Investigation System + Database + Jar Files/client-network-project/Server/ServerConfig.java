public final class ServerConfig {
    private static final int DEFAULT_PORT = 12345;
    private static final int DEFAULT_MAX_CLIENTS = 10;

    private final int port;
    private final int maxClients;

    private ServerConfig(int port, int maxClients) {
        this.port = port;
        this.maxClients = maxClients;
    }

    public static ServerConfig fromArgs(String[] args) {
        int port = parseIntEnv("SERVER_PORT", DEFAULT_PORT);
        int maxClients = parseIntEnv("SERVER_MAX_CLIENTS", DEFAULT_MAX_CLIENTS);

        for (String arg : args) {
            if (arg.startsWith("--port=")) {
                port = parseInt(arg.substring("--port=".length()), port);
            } else if (arg.startsWith("--max-clients=")) {
                maxClients = parseInt(arg.substring("--max-clients=".length()), maxClients);
            }
        }

        return new ServerConfig(port, Math.max(1, maxClients));
    }

    public int getPort() {
        return port;
    }

    public int getMaxClients() {
        return maxClients;
    }

    private static int parseIntEnv(String key, int fallback) {
        String value = System.getenv(key);
        return parseInt(value, fallback);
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
