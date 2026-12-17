// Reconstruction from Week9Meet_Template.docx.
import java.util.*;

public class Meeting9 {
    static <T> int indexOf(T[] array, T item) {
        for (int i = 0; i < array.length; i++)
            if (Objects.equals(array[i], item)) return i;
        return -1;
    }

    static <T> T set(T[] array, int index, T item) {
        T old = array[index];
        array[index] = item;
        return old;
    }

    // Arrival times are supplied in chronological order. Drain the queue at the end.
    static int totalWait(int... arrivals) {
        Queue<Integer> queue = new ArrayDeque<>();
        for (int arrival : arrivals) queue.add(arrival);
        int free = 0, wait = 0;
        while (!queue.isEmpty()) {
            int arrival = queue.remove();
            int start = Math.max(free, arrival);
            wait += start - arrival;
            free = start + 2;
        }
        return wait;
    }

    static class History {
        String current = "home";
        final Deque<String> back = new ArrayDeque<>(), forward = new ArrayDeque<>();
        void visit(String page) {
            back.push(current);
            current = page;
            forward.clear();
        }
        void move(Deque<String> from, Deque<String> to) {
            if (from.isEmpty()) return;
            to.push(current);
            current = from.pop();
        }
        void previous() { move(back, forward); }
        void next() { move(forward, back); }
    }

    public static void main(String[] args) {
        String[] items = {"A", "B", null, "B"};
        assert indexOf(items, new String("B")) == 1;
        assert indexOf(items, null) == 2 && indexOf(items, "C") == -1;
        String old = set(items, 1, "C");
        assert old.equals("B") && items[1].equals("C");
        assert totalWait() == 0 && totalWait(0, 2, 4) == 0;
        assert totalWait(0, 0, 1, 8) == 5;
        History history = new History();
        history.previous();
        history.visit("A");
        history.visit("B");
        history.previous();
        assert history.current.equals("A");
        history.next();
        assert history.current.equals("B");
        history.previous();
        history.visit("C");
        history.next();
        assert history.current.equals("C") && history.forward.isEmpty();
        System.out.println("Queue and history passed");
    }
}
