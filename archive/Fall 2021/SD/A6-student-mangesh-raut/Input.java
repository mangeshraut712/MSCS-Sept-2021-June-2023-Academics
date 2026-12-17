import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Input extends Filter {

	private final Scanner scanner;

	public Input(Pipe inPipe, Pipe outPipe) throws FileNotFoundException {
		super(inPipe, outPipe);
		scanner = new Scanner(new File("kwic.txt"));
	}

	@Override
	void filter() throws FileNotFoundException {
		while (scanner.hasNextLine()) {
			String string = scanner.nextLine();
			outPipe.write(string);
		}
		scanner.close();
		outPipe.close();
		this.stop();

	}
}
