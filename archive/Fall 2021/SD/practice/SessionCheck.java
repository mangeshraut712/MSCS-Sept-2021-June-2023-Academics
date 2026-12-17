import java.io.*;
import java.net.*;

class SessionCheck {
    public static void main(String[] args) throws Exception {
        Input input = new Input();
        java.util.List<String> seen = new java.util.ArrayList<>();
        input.attach(line -> {
            if ("first".equals(line)) input.attach(seen::add);
        });
        input.read(new java.util.ArrayList<>(java.util.List.of("first", "second")));
        assert seen.equals(java.util.List.of("second")) : seen;

        int port = Integer.parseInt(args[0]);
        try (Socket left = new Socket(InetAddress.getLoopbackAddress(), port);
             Socket right = new Socket(InetAddress.getLoopbackAddress(), port)) {
            left.setSoTimeout(4000);
            right.setSoTimeout(4000);
            PrintWriter a = new PrintWriter(left.getOutputStream(), true);
            PrintWriter b = new PrintWriter(right.getOutputStream(), true);
            BufferedReader x = new BufferedReader(new InputStreamReader(left.getInputStream()));
            BufferedReader y = new BufferedReader(new InputStreamReader(right.getInputStream()));
            a.println("  alpha\tbeta  alpha    beta  ");
            b.println("Ada");
            a.println("   ");
            a.println("Zulu");
            assert "Ada".equals(y.readLine()) && "".equals(y.readLine());
            assert "alpha beta alpha beta".equals(x.readLine());
            assert "beta alpha beta alpha".equals(x.readLine());
            assert "".equals(x.readLine()) && "".equals(x.readLine());
            assert "Zulu".equals(x.readLine()) && "".equals(x.readLine());
        }
    }
}
