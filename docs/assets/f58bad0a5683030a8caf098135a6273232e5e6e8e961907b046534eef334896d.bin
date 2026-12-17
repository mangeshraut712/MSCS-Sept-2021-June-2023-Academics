import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Alphabetizer extends Subject implements Observer {
    private static final Comparator<String> CASE_INSENSITIVE_THEN_NATURAL =
            String.CASE_INSENSITIVE_ORDER.thenComparing(Comparator.naturalOrder());

    private final List<String> lines = new ArrayList<>();

    public List<String> getAlphabetizedLines() {
        List<String> sorted = new ArrayList<>(lines);
        sorted.sort(CASE_INSENSITIVE_THEN_NATURAL);
        return sorted;
    }

    @Override
    public void update(String string) {
        if (string != null && !string.trim().isEmpty()) {
            lines.add(string);
        }
    }
}
