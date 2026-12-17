import java.util.ArrayList;
import java.util.List;

public class Administrator extends CookieDecorator {
    private final List<String> receipts = new ArrayList<>();

    Administrator(Cookie cookie) {
        super(cookie);
    }

    void record(String receipt) {
        receipts.add(receipt);
    }

    public List<String> requestedData() {
        return new ArrayList<>(receipts);
    }

    public String export(String delimiter) {
        if (delimiter == null || delimiter.length() != 1 || "\r\n\"".contains(delimiter))
            throw new IllegalArgumentException("Choose a one-character separator");
        List<String> lines = new ArrayList<>();
        for (String receipt : receipts) {
            String[] fields = receipt.split(", ", -1);
            for (int i = 0; i < fields.length; i++) {
                if (fields[i].contains(delimiter))
                    fields[i] = "\"" + fields[i].replace("\"", "\"\"") + "\"";
            }
            lines.add(String.join(delimiter, fields));
        }
        return String.join(System.lineSeparator(), lines);
    }
}
