import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class CircularShifter extends Subject implements Observer {
    public void shiftLine(String line) {
        if (line.isBlank()) return;
        List<String> words = Arrays.asList(line.strip().split("\\p{javaWhitespace}+"));
        String original = String.join(" ", words);
        String current = original;
        do {
            notifyAllObservers(current);
            Collections.rotate(words, 1);
            current = String.join(" ", words);
        } while (!current.equals(original));
    }

    @Override
    public void update(String string) {
        shiftLine(string);
    }
}
