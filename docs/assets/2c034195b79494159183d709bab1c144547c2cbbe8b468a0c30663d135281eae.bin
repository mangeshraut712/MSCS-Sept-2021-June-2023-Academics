import java.util.ArrayList;
import java.util.List;

/** New practice exercise using A3. Predict the event order before running. */
public class MidtermPractice {
    public static void main(String[] args) {
        CircularShifter shifts = new CircularShifter();
        Alphabetizer index = new Alphabetizer();
        List<String> trace = new ArrayList<>();
        List<String> output = new ArrayList<>();

        // A one-shot observer should be removable while the other observer still runs.
        shifts.attach(new Observer() {
            public void update(Message message) {
                trace.add(message.getString());
                shifts.detach(this);
            }
        });
        shifts.attach(index);
        index.attach(message -> output.add(message.isFinished() ? "<end>" : message.getString()));

        shifts.update(new Message("red blue green"));
        shifts.update(new Message("BLUE GREEN RED"));
        assert output.isEmpty() : "Index published before completion";
        shifts.update(new Message(true));

        System.out.println("One-shot observer " + trace);
        System.out.println("Completed index " + output);
        assert trace.equals(List.of("green red blue"));
        assert output.equals(List.of("blue green red", "green red blue", "red blue green", "<end>"));
    }
}
