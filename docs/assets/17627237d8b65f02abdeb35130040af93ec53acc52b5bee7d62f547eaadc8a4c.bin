import java.io.FileNotFoundException;
import java.io.PrintWriter;

public class Output extends Filter {
	private final PrintWriter printWriter;

	public Output(Pipe inPipe, Pipe outPipe) throws FileNotFoundException {
		super(inPipe, outPipe);
		printWriter = new PrintWriter("kwic_output.txt");
	}

	@Override
	void filter() {

		while (inPipe.isNotEmptyOrIsNotClosed()) {
			if (inPipe.hasNext()) {
				printWriter.write(inPipe.read() + "\n");

			}

		}
		printWriter.close();
		this.stop();

	}
}