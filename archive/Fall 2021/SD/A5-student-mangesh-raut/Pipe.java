import java.util.Queue;
import java.util.concurrent.ConcurrentLinkedQueue;

public class Pipe {

	Queue<String> queue;
	private volatile boolean closed;

	public Pipe() {
		queue = new ConcurrentLinkedQueue<>();
		closed = false;
	}

	void write(String string) {
		queue.offer(string);
	}

	String read() {
		return queue.poll();
	}

	boolean isNotEmptyOrIsNotClosed() {
		return !closed || !queue.isEmpty();
	}

	boolean hasNext() {
		return !queue.isEmpty();
	}

	void close() {
		closed = true;
	}
}
