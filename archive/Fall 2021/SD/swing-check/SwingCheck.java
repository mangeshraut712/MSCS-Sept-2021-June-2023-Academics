import DB.CrimeDB_Functions;
import UI.StationLogin;
import java.awt.*;
import java.awt.event.*;
import java.io.File;
import java.sql.*;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.*;
import java.util.function.Supplier;
import javax.swing.*;
import javax.swing.text.JTextComponent;

public final class SwingCheck {
    static final boolean legacy = Boolean.getBoolean("legacy");
    static final String url = System.getenv("CRIME_DB_URL");
    static Connection check;
    static String scalar(String sql) throws SQLException {
        try (Statement s = check.createStatement(); ResultSet r = s.executeQuery(sql)) {
            if (!r.next()) throw new AssertionError("Expected row");
            return r.getString(1);
        }
    }
    static void require(boolean ok, String what) {
        if (!ok) throw new AssertionError(what);
    }
    static void database() throws Exception {
        require(url.startsWith("jdbc:mysql://127.0.0.1:") && url.contains("/coursework?"), "test URL");
        // Keep the application's legacy localhost fallback away from other databases.
        Class.forName("com.mysql.cj.jdbc.Driver");
        Driver jdbc = DriverManager.getDriver(url);
        for (Driver d : DriverManager.drivers().toList()) DriverManager.deregisterDriver(d);
        DriverManager.registerDriver((Driver) java.lang.reflect.Proxy.newProxyInstance(
            SwingCheck.class.getClassLoader(), new Class<?>[]{Driver.class}, (proxy, method, args) -> {
                if (method.getName().equals("connect") && !url.equals(args[0])) {
                    if (!legacy) return null;
                    // The old UI hardcodes its connection. Replace the entire request locally.
                    args[0] = url;
                    java.util.Properties p = new java.util.Properties();
                    p.setProperty("user", System.getenv("CRIME_DB_USER"));
                    p.setProperty("password", System.getenv("CRIME_DB_PASS"));
                    args[1] = p;
                }
                try { return method.invoke(jdbc, args); }
                catch (java.lang.reflect.InvocationTargetException e) { throw e.getCause(); }
            }));
        check = DriverManager.getConnection(url, System.getenv("CRIME_DB_USER"), System.getenv("CRIME_DB_PASS"));
        new CrimeDB_Functions();
        require(check != CrimeDB_Functions.con && "coursework".equals(CrimeDB_Functions.con.getCatalog()), "app connection");
        require("1".equals(scalar("select count(*) from police_officer o join police_station s using(police_stationId)")), "seed join");
        for (String table : List.of("fir", "cases", "criminal"))
            require("0".equals(scalar("select count(*) from " + table)), "expected empty course table " + table);
        System.out.println("PASS JDBC  " + check.getMetaData().getDriverVersion() + "  MySQL " + scalar("select version()"));
    }
    static <T> T edt(Supplier<T> action) throws Exception {
        FutureTask<T> task = new FutureTask<>(action::get);
        EventQueue.invokeLater(task);
        return task.get(15, TimeUnit.SECONDS);
    }
    static <T> T await(String label, Supplier<T> find) throws Exception {
        for (int i = 0; i < 150; i++) {
            T found = edt(find);
            if (found != null) return found;
            Thread.sleep(50);
        }
        throw new AssertionError("Timed out waiting for " + label);
    }
    static <T> List<T> components(Container parent, Class<T> type) {
        List<T> result = new ArrayList<>();
        for (Component c : parent.getComponents()) {
            if (type.isInstance(c) && c.isShowing()) result.add(type.cast(c));
            if (c instanceof Container child && c.isShowing()) result.addAll(components(child, type));
        }
        return result;
    }
    static JFrame frame(String title) throws Exception {
        return await(title, () -> {
            for (Window w : Window.getWindows())
                if (w instanceof JFrame f && f.isShowing() && title.equals(f.getTitle().trim())) return f;
            return null;
        });
    }
    static void fill(JFrame f, String... values) throws Exception {
        edt(() -> {
            var fields = components(f, JTextComponent.class);
            fields.removeIf(x -> !x.isEditable());
            fields.sort(Comparator.comparingInt(Component::getY).thenComparingInt(Component::getX));
            require(fields.size() == values.length, "Field count " + fields.size() + " in " + f.getTitle());
            for (int i = 0; i < values.length; i++) fields.get(i).setText(values[i]);
            for (Component c : components(f, Component.class))
                if (c instanceof JComboBox<?> box) box.setSelectedIndex(1);
            return true;
        });
    }
    static void click(JFrame f, String text) throws Exception {
        click(f, text, 0);
    }
    static void click(JFrame f, String text, int index) throws Exception {
        Component target = edt(() -> components(f, Component.class).stream()
            .filter(c -> c instanceof JButton b && text.equals(b.getText())
                      || c instanceof JLabel l && text.equals(l.getText().trim()))
            .sorted(Comparator.comparingInt(Component::getY)).skip(index).findFirst().orElseThrow(() -> new AssertionError(text)));
        // These forms bind mouseClicked rather than ActionListener. No desktop input.
        EventQueue.invokeLater(() -> target.dispatchEvent(new MouseEvent(target, MouseEvent.MOUSE_CLICKED,
            System.currentTimeMillis(), 0, 4, 4, 1, false, MouseEvent.BUTTON1)));
    }
    static void message(String expected) throws Exception {
        String actual = await(expected, () -> {
            for (Window w : Window.getWindows()) if (w instanceof JDialog d && d.isShowing()) {
                for (JOptionPane pane : components(d, JOptionPane.class)) {
                    String value = String.valueOf(pane.getMessage());
                    pane.setValue(JOptionPane.OK_OPTION);
                    return value;
                }
            }
            return null;
        });
        require(actual.contains(expected), "Expected " + expected + ", received " + actual);
        System.out.println("PASS " + expected);
    }
    static void tab(JFrame f, int index) throws Exception {
        edt(() -> { components(f, JTabbedPane.class).getFirst().setSelectedIndex(index); return true; });
    }
    static void selectAct(JFrame form, int index) throws Exception {
        edt(() -> {
            for (Component c : components(form, Component.class)) {
                if (c instanceof JComboBox<?> box) {
                    box.setSelectedIndex(index);
                    return true;
                }
            }
            throw new AssertionError("Missing ACT selector");
        });
        click(form, "Search", 1);
    }
    static JFrame report(JFrame f, String id, String marker) throws Exception {
        tab(f, 1);
        fill(f, id);
        click(f, "Search");
        return displayedReport(id, marker);
    }
    static JFrame displayedReport(String id, String marker) throws Exception {
        JFrame result = await("report " + id, () -> {
            for (Window w : Window.getWindows()) if (w instanceof JFrame r && r.isShowing()
                    && components(r, JButton.class).stream().anyMatch(b -> "Delete".equals(b.getText()))) {
                var texts = components(r, JLabel.class).stream().map(JLabel::getText).toList();
                if (texts.contains(marker) && texts.contains(id)) return r;
            }
            return null;
        });
        System.out.println("PASS displayed report " + id);
        return result;
    }
    static void test() throws Exception {
        database();
        Toolkit.getDefaultToolkit().addAWTEventListener(event -> {
            if (event.getID() == WindowEvent.WINDOW_OPENED && event.getSource() instanceof Window w) {
                w.setAutoRequestFocus(false);
                w.setLocation(-5000, -5000);
            }
        }, AWTEvent.WINDOW_EVENT_MASK);
        StationLogin.main(null);
        JFrame f = frame("Crime Investigation System");
        fill(f, scalar("select username from police_station"), System.getenv("CHECK_STATION"));
        click(f, "Login");
        f = frame("Crime Investigation/Home");
        click(f, "* New officer Registration");
        f = frame("New Officer Registrstion");
        String stationId = scalar("select police_stationId from police_station");
        fill(f, stationId, "Test Officer", "Test", "2025550112", "Demo", "demoofficer", "example123");
        click(f, "Sign Up"); message("Registeration Successful");
        require("2".equals(scalar("select count(*) from police_officer")), "officer registration");
        click(f, "Sign Up"); message("User already exists");
        click(f, "* Officer Login");
        f = frame("Officer Login");
        fill(f, scalar("select username from police_officer where username <> 'demoofficer'"), System.getenv("CHECK_OFFICER"));
        click(f, "Login");
        f = frame("Officer home");
        System.out.println("PASS station and officer login");
        if (!legacy) { click(f, "Submit"); message("Please fill all required FIR fields"); }
        fill(f, "7101", "Course station", "Test report", "Example", "Demo address", "Test city",
             "17/12/2026", "2025550100", "test@example.invalid", "Fixture details");
        click(f, "Submit"); message("FIR created successfully");
        require("Test report".equals(scalar("select title from fir where firId=7101")), "FIR stored");
        tab(f, 1);
        fill(f, "999999");
        click(f, "Search"); message("FIR not found");
        selectAct(f, 0); message("Select an ACT before searching");
        selectAct(f, 2); message("No FIR found for ACT 302");
        selectAct(f, 1);
        click(displayedReport("7101", "Test report"), "Back search");
        System.out.println("PASS FIR search by ACT");
        f = frame("Officer home");
        click(f, "* Cases");
        f = frame("Officer case");
        fill(f, "7101", "7201", "17/12/2026", "Demo office", "Folder", "Sample case");
        click(f, "Submit"); message("Case created!");
        require("7101".equals(scalar("select firId from cases where caseId=7201")), "case link");
        tab(f, 1);
        fill(f, "999999");
        click(f, "Search"); message("Case not found!");
        click(report(f,"7201","Demo office"), "Delete"); message("Case deleted successfully");
        require("0".equals(scalar("select count(*) from cases")), "case removal");
        f = frame("Officer case");
        click(f, "* Criminals");
        f = frame("Criminals");
        fill(f, "7301", "Fictional Test", "Demo address", "Test city", "75", "180",
             "17/12/2026", "18/12/2026", "Test city", "01/01/1990", "Demo", "301");
        if (!legacy) { click(f, "Submit"); message("Please add a criminal image"); }
        click(f, "Add image");
        JFileChooser chooser = await("image chooser", () -> {
            for (Window w : Window.getWindows()) if (w.isShowing())
                for (JFileChooser ch : components(w, JFileChooser.class)) return ch;
            return null;
        });
        edt(() -> {
            chooser.setSelectedFile(new File(legacy ? "classes/fir.jpg" : "classes/assets/fir.jpg").getAbsoluteFile());
            chooser.approveSelection();
            return true;
        });
        click(f, "Submit"); message("Criminal added successfully");
        require("Fictional Test".equals(scalar("select name from criminal where criminalId=7301")), "record saved");
        var saved = javax.imageio.ImageIO.read(new File("criminals/7301.jpg"));
        require(saved != null, "JPEG saved");
        tab(f, 1);
        fill(f, "999999");
        click(f, "Search"); message("Criminal does not exists!");
        JFrame details = report(f, "7301", "Fictional Test");
        require(edt(() -> components(details, JLabel.class).stream().anyMatch(label ->
            label.getIcon() instanceof ImageIcon icon && icon.getIconWidth() == saved.getWidth()
            && icon.getIconHeight() == saved.getHeight())), "JPEG loaded at saved dimensions");
        var neighbor = new File("criminals/7302.jpg").toPath();
        java.nio.file.Files.writeString(neighbor, "other record");
        click(details, "Delete"); message("Report deleted successfully");
        require(!new File("criminals/7301.jpg").exists(), "deleted photo remains");
        require(java.nio.file.Files.readString(neighbor).equals("other record"), "neighbor changed");
        require(!new CrimeDB_Functions().delete_criminal("7301"), "stale delete succeeded");
        require("0".equals(scalar("select count(*) from criminal")), "record removal");
        f = frame("Criminals");
        click(f, "* FIR");
        f = frame("Officer home");
        click(report(f, "7101", "Test report"), "Delete"); message("FIR deleted successfully");
        require("0".equals(scalar("select count(*) from fir")), "FIR removal");
        f = frame("Officer home");
        click(f, "Log out"); message("Succesfully Logout.");
        f = frame("Officer Login");
        fill(f, "demoofficer", "example123");
        click(f, "Login");
        frame("Officer home");
        require("Test Officer".equals(new CrimeDB_Functions().getProfileName("demoofficer")), "registered profile");
        System.out.println("PASS login with newly registered account");
        System.out.println("PASS row and photo removed, neighbor intact, stale delete rejected");
    }
    public static void main(String[] args) {
        int code = 1;
        try {
            test();
            check.close();
            CrimeDB_Functions.con.close();
            code = 0;
        } catch (Throwable error) { error.printStackTrace(); }
        System.exit(code);
    }
}
