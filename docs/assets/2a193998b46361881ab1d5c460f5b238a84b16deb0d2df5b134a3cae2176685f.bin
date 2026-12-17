import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class CircularShifter extends Subject implements Observer {

    public void shiftLine(String line) {
        if (line == null) {
            return;
        }

        String normalized = line.trim();
        if (normalized.isEmpty()) {
            return;
        }

        List<String> words = new ArrayList<>(Arrays.asList(normalized.split("\\s+")));
        for (int i = 0; i < words.size(); i++) {
            notifyAllObservers(String.join(" ", words));
            rotateRight(words);
        }
    }

    private void rotateRight(List<String> words) {
        if (words.size() < 2) {
            return;
        }
        String last = words.remove(words.size() - 1);
        words.add(0, last);
    }

    @Override
    public void update(String string) {
        shiftLine(string);
    }
}
