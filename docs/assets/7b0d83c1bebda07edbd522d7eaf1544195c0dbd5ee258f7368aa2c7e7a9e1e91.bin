import java.util.List;

public class Input extends Subject {

    public void read(List<String> clientInput) {
        for (String line : clientInput) {
            if (line != null && !line.trim().isEmpty()) {
                notifyAllObservers(line);
            }
        }
    }
}
