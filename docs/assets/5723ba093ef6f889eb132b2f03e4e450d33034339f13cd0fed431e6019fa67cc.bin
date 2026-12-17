import java.util.ArrayList;
import java.util.List;

class ObserverCheck {
    public static void main(String[] args) {
        CircularShifter shifts = new CircularShifter();
        List<String> log = new ArrayList<>();
        shifts.attach(new Observer() {
            public void update(String word) {
                shifts.detach(this);
            }
        });
        shifts.attach(log::add);
        shifts.shiftLines("one two");
        assert log.equals(List.of("two one", "one two")) : log;
    }
}
