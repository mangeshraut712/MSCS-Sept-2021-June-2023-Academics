import java.util.List;
import java.util.Locale;

public class CookieVendingMachine {
	private final Administrator sales = new Administrator(new Calculate(0));

	public List<String> machine() {
		return sales.requestedData();
	}

	public String exportSales(String delimiter) {
		return sales.export(delimiter);
	}

	public void start(ScannerWrapper input, SystemWrapper output) {
		CookieBase base = new CookieBase(0, 0, 0, input, output);
		CookieContents contents = new CookieContents(0, 0, 0, input, output);
		Cookie.Builder builder = new Cookie.Builder();
		builder.base(base.selectCookieBase(input, output));
		builder.content(contents.selectCookieContents(input, output));
		output.println("Choose shape (circle, star, heart)");
		CookieShape shape = new CookieShapeFactory().create(input.nextLine().trim().toUpperCase(Locale.ROOT));
		Cookie order = builder.shape(shape.cookieShapeValue()).build();
		int cost = (int) Math.round(order.calculateTotal() * 100);
		output.println(String.format(Locale.ROOT, "Total $%.2f", cost / 100.0));
		output.println("Enter counts of pennies, nickels, dimes, quarters, ones, fives separated by commas");
		int[] counts = Coin.coinValue(input.nextLine());
		if (counts.length != 6) throw new IllegalArgumentException("Expected six counts");
		for (int count : counts) {
			if (count < 0 || count > Integer.MAX_VALUE / 41)
				throw new IllegalArgumentException("Invalid currency count");
		}
		Coin coins = new Coin(counts[0], counts[1], counts[2], counts[3]);
		CoinBundle bills = new CoinBundle(counts[4], counts[5]);
		long paid = coins.currencyAmount() + 100L * bills.currencyAmount();
		Deposit deposit = new Deposit(paid / 100.0);
		if (new CookieTotal(new CookieContext()).totalBill(order, deposit) == deposit) {
			output.println(String.format(Locale.ROOT, "Insufficient payment. Refund $%.2f", paid / 100.0));
			return;
		}
		String receipt = base.getCookieDetails() + ", " + contents.getCookieDetails() + ", " + shape.getCookieDetails();
		sales.record(receipt);
		output.println(String.format(Locale.ROOT, "Dispensed %s. Change $%.2f", receipt, (paid - cost) / 100.0));
	}

	public static void main(String[] args) {
		try {
			new CookieVendingMachine().start(ScannerWrapper.getInstance(), SystemWrapper.getInstance());
		} catch (IllegalArgumentException | java.util.NoSuchElementException e) {
			String reason = e instanceof java.util.NoSuchElementException ? "Incomplete order" : e.getMessage();
			System.err.println("Invalid order: " + reason);
			System.exit(1);
		}
	}
}
