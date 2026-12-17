import java.util.Locale;

public class CookieContents implements CookieDetails {
	double raisins;
	double walnuts;
	double chocolateChips;
	int darkPercentage;
	ScannerWrapper scannerWrapper;
	SystemWrapper systemWrapper;

	public CookieContents(double raisins, double walnuts, double chocolateChips, ScannerWrapper scannerWrapper,
			SystemWrapper systemWrapper) {
		this.raisins = raisins;
		this.walnuts = walnuts;
		this.chocolateChips = chocolateChips;
		this.scannerWrapper = scannerWrapper;
		this.systemWrapper = systemWrapper;
	}

	private String selection = "raisins";

	public Double setCookieCookieContents() {
		raisins = 0.50;
		walnuts = 0.50;
		chocolateChips = 0.25;
		switch (selection) {
		case "raisins": return raisins;
		case "walnuts": return walnuts;
		case "chocolatechips": return chocolateChips;
		default: throw new IllegalArgumentException("Unknown contents: " + selection);
		}
	}

	public Double selectCookieContents(ScannerWrapper input, SystemWrapper output) {
		output.println("Choose contents (raisins, walnuts, chocolateChips)");
		selection = input.nextLine().trim().toLowerCase(Locale.ROOT).replace(" ", "").replace("-", "");
		return setCookieCookieContents();
	}

	@Override
	public String getCookieDetails() {
		return selection;
	}
}
