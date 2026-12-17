
public class OutputFactory {

	SystemWrapper systemWrapper;

	public OutputFactory(SystemWrapper systemWrapper) {
		this.systemWrapper = systemWrapper;
	}

	public Output create(String string) {

		OutputType outputType;
		try {
			outputType = OutputType.valueOf(string);
		} catch (IllegalArgumentException ex) {
			throw new IllegalArgumentException("Expected FILE or CONSOLE for output", ex);
		}

		return outputType.getInstance(systemWrapper);

	}

}
