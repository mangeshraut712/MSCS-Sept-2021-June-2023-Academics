import java.util.ArrayDeque;

/** FIFO adapter for the original elimination exercise. */
class Queue {
    private final ArrayDeque<Integer> ids = new ArrayDeque<>();
    void enqueue(int id) { ids.addLast(id); }
    int dequeue() { return ids.removeFirst(); }
    boolean empty() { return ids.isEmpty(); }
}
