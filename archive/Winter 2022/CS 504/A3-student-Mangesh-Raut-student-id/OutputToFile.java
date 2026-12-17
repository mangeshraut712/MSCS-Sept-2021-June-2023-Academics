import java.io.UncheckedIOException;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.List;

public class OutputToFile implements Output {
	PrintWriter printWriter;

	@Override
	public void write(List<String> lines) {
		try {
			printWriter = new PrintWriter("kwic_output.txt");
		} catch (FileNotFoundException e) {
			throw new UncheckedIOException("Cannot open kwic_output.txt", e);
		}
		for (String string : lines) {
			printWriter.write(string + "\n");
		}
		printWriter.close();
	}

}
