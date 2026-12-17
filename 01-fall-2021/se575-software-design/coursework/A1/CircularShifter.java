import java.util.ArrayList;
import java.util.List;

public class CircularShifter {

	public List<String> shiftLines(List<String> lines) {
		List<String> rotateLine = new ArrayList<String>();

		for (String string : lines) {
			if (string.isBlank()) continue;
			String[] line = string.strip().split("\\p{javaWhitespace}+");
			this.lengthShift(line, rotateLine);

		}
		return rotateLine;
	}

	private void innerShift(String[] line) {

		for (int i = line.length - 1; i > 0; i--) {
			line[i] = line[i - 1];
		}

	}

	private void lengthShift(String[] line, List<String> rotateLine) {
		int word = 0;
		while (word < line.length) {
			String lastWord = line[line.length - 1];
			this.innerShift(line);
			line[0] = lastWord;
			rotateLine.add(String.join(" ", line));
			word++;
		}

	}
}
