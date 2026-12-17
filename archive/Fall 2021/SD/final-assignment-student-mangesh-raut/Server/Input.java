import java.util.ArrayList;

public class Input extends Subject {

    public void read(ArrayList<String> clientInput) {
        for (String line : clientInput) {
            notifyAllObservers(line);
        }
    }
}