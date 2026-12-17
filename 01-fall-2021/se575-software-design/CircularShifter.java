public class CircularShifter extends Subject implements Observer {

	public void shiftLines(String lines) {

		if (lines.isBlank()) return;
		String[] line = lines.strip().split("\\p{javaWhitespace}+");
		int word = 0;
		while (word < line.length) {
			String lastWord = line[line.length - 1];
			this.innerShift(line);
			line[0] = lastWord;
			Message message = new Message(String.join(" ", line));
			this.notifyAllObservers(message);
			word++;
		}
	}

	private void innerShift(String[] line) {
		for (int i = line.length - 1; i > 0; i--) {
			line[i] = line[i - 1];
		}
	}

	@Override
	public void update(Message message) {
		if (!message.isFinished()) {
			this.shiftLines(message.getString());
		} else {
			Message booleanMessage = new Message(true);
			this.notifyAllObservers(booleanMessage);

		}
	}
}
