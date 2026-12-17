import java.util.Locale;

public class CookieBase implements CookieDetails {
	double regular;
	double glutenFree;
	double vegan;
	ScannerWrapper scannerWrapper;
	SystemWrapper systemWrapper;

	public CookieBase(double regular, double glutenFree, double vegan, ScannerWrapper scannerWrapper,
			SystemWrapper systemWrapper) {
		this.regular = regular;
		this.glutenFree = glutenFree;
		this.vegan = vegan;
		this.scannerWrapper = scannerWrapper;
		this.systemWrapper = systemWrapper;
	}

	private String selection = "regular";

	public Double setCookieBaseValue() {
		regular = 1.00;
		glutenFree = 1.25;
		vegan = 1.50;
		switch (selection) {
		case "regular": return regular;
		case "glutenfree": return glutenFree;
		case "vegan": return vegan;
		default: throw new IllegalArgumentException("Unknown base: " + selection);
		}
	}

	public Double selectCookieBase(ScannerWrapper input, SystemWrapper output) {
		output.println("Choose base (regular, glutenFree, vegan)");
		selection = input.nextLine().trim().toLowerCase(Locale.ROOT).replace(" ", "").replace("-", "");
		return setCookieBaseValue();
	}

	@Override
	public String getCookieDetails() {
		return selection;
	}
}
